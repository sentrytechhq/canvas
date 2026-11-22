import * as SecureStore from 'expo-secure-store';
import { refreshNotifications } from '@/features/notifications/notification-events';

export type AccountRole = 'buyer' | 'supplier';
type Tokens = { accessToken: string; refreshToken: string };
export type Challenge = Tokens & { challengeId: string; delivery: 'sent'; verificationRequired: true };
type Session = Tokens & { role: AccountRole };
type Pending = { challenge: Challenge; role: AccountRole; remember: boolean; email?: string };

export let pendingChallenge: Pending | undefined;
export let resetCapability: string | undefined;
export function setResetCapability(value: string | undefined) { resetCapability = value; }
export function setChallenge(value: Pending | undefined) { pendingChallenge = value; }

let session: Session | undefined;
let persistent = false;
let refresh: Promise<Session> | undefined;
const sessionKey = 'canvas.verified-session';
const signInPreferenceKey = 'canvas.remembered-sign-in';
type SignInPreference = { email: string; role: AccountRole };

export async function getSignInPreference(): Promise<SignInPreference | undefined> {
  if (!(await SecureStore.isAvailableAsync())) return undefined;
  const raw = await SecureStore.getItemAsync(signInPreferenceKey);
  if (!raw) return undefined;
  try {
    const value = JSON.parse(raw) as SignInPreference;
    if (typeof value.email === 'string' && value.email.trim() && ['buyer', 'supplier'].includes(value.role)) return value;
  } catch { /* Ignore an invalid preference; it never authenticates a user. */ }
  return undefined;
}

export async function saveSignInPreference(value?: SignInPreference) {
  if (!(await SecureStore.isAvailableAsync())) return;
  if (value) await SecureStore.setItemAsync(signInPreferenceKey, JSON.stringify(value));
  else await SecureStore.deleteItemAsync(signInPreferenceKey);
}

export class CanvasApiError extends Error {
  constructor(readonly status: number, readonly code: string, message: string) {
    super(message);
  }
}

export function errorMessage(error: unknown) {
  return error instanceof CanvasApiError ? error.message : 'Unable to complete this request. Try again.';
}

export async function request<T>(path: string, method = 'GET', body?: unknown, token?: string, headers?: Record<string, string>): Promise<T> {
  const base = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
  if (!base) throw new CanvasApiError(0, 'CONFIGURATION', 'The Canvas service is not configured.');
  const binary = body instanceof ArrayBuffer;
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), 30000);
  try {
    const response = await fetch(base + '/v1' + path, {
      method,
      signal: timeout.signal,
      headers: {
        ...(body === undefined ? {} : { 'Content-Type': binary ? 'application/octet-stream' : 'application/json' }),
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : binary ? body : JSON.stringify(body),
    });
    if (response.status === 204) return undefined as T;
    const payload = await response.json().catch(() => undefined);
    if (timeout.signal.aborted) throw new CanvasApiError(0, 'NETWORK', 'The request timed out. Try again.');
    if (!response.ok) throw new CanvasApiError(response.status, payload?.error?.code ?? 'REQUEST_FAILED', payload?.error?.message ?? 'Canvas could not complete the request.');
    if (payload === undefined) throw new CanvasApiError(response.status, 'INVALID_RESPONSE', 'Canvas returned an unexpected response.');
    return payload as T;
  } catch (error) {
    if (error instanceof CanvasApiError) throw error;
    throw new CanvasApiError(0, 'NETWORK', 'Could not reach Canvas. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }
}

export async function activateSession(tokens: Tokens, role: AccountRole, remember: boolean, email?: string) {
  const next = { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, role };
  // Refresh rotates tokens without replacing the last verified sign-in preference.
  if (email) await saveSignInPreference(remember ? { email: email.trim(), role } : undefined);
  else if (!remember) await saveSignInPreference();
  if (await SecureStore.isAvailableAsync()) {
    if (remember) await SecureStore.setItemAsync(sessionKey, JSON.stringify(next));
    else await SecureStore.deleteItemAsync(sessionKey);
  }
  persistent = remember;
  session = next;
}

export async function getSession() {
  if (session) return session;
  if (!(await SecureStore.isAvailableAsync())) return undefined;
  const raw = await SecureStore.getItemAsync(sessionKey);
  if (!raw) return undefined;
  try {
    const candidate = JSON.parse(raw) as Session;
    if (!candidate.accessToken || !candidate.refreshToken || !['buyer', 'supplier'].includes(candidate.role)) return undefined;
    persistent = true;
    session = candidate;
    return session;
  } catch {
    return undefined;
  }
}

export async function clearSession() {
  session = undefined;
  persistent = false;
  setChallenge(undefined);
  setResetCapability(undefined);
  if (await SecureStore.isAvailableAsync()) await SecureStore.deleteItemAsync(sessionKey);
}

export async function authorized<T>(path: string, method = 'GET', body?: unknown, headers?: Record<string, string>): Promise<T> {
  const current = await getSession();
  if (!current) throw new CanvasApiError(401, 'AUTH_REQUIRED', 'Sign in to continue.');
  const notify = (result: T) => {
    if (method !== 'GET' && method !== 'HEAD' && /^\/(buyer|supplier)\/(orders|checkouts|notifications)(\/|$)/.test(path)) refreshNotifications();
    return result;
  };
  try {
    return notify(await request<T>(path, method, body, current.accessToken, headers));
  } catch (err) {
    if (!(err instanceof CanvasApiError) || err.code !== 'INVALID_SESSION') throw err;
    const next = await (refresh ??= (async () => {
      try {
        const tokens = await request<Tokens>('/auth/refresh', 'POST', { refreshToken: current.refreshToken });
        if (session !== current) {
          if (session?.role === current.role) return session;
          throw new CanvasApiError(401, 'AUTH_REQUIRED', 'Sign in to continue.');
        }
        await activateSession(tokens, current.role, persistent);
        return session!;
      } catch (error) {
        if (error instanceof CanvasApiError && error.status === 401 && session === current) await clearSession();
        throw error;
      }
    })().finally(() => { refresh = undefined; }));
    return notify(await request<T>(path, method, body, next.accessToken, headers));
  }
}

export async function signOut() {
  const current = await getSession();
  if (current) await request<void>('/auth/logout', 'POST', {}, current.accessToken);
  await clearSession();
}

export function isoDate(date: string) {
  const parts = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date.trim());
  return parts ? [parts[3], parts[1], parts[2]].join('-') : '';
}

export const buyerAgreements = [
  { documentType: 'terms', version: 'v2.2026-11-13-dev' },
  { documentType: 'privacy_notice', version: 'v2.2026-11-13-dev' },
] as const;
