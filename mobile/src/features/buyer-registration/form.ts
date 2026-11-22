import { z } from 'zod';

/**
 * B1.1 Buyer Registration: on-screen form checks only (frontend sample).
 *
 * These checks exist so the screen can show its Figma error states.
 * They are NOT the business rules: the real rules (password rule, mobile
 * formats, duplicate email/mobile) come from the SRS and the server later.
 */

export type RegistrationValues = {
  fullName: string;
  email: string;
  /** Digits after the fixed +63 prefix, kept as typed with spaces. */
  mobile: string;
  /** MM/DD/YYYY */
  dateOfBirth: string;
  password: string;
  confirmPassword: string;
  consent: boolean;
};

export type RegistrationField = keyof RegistrationValues;
export type RegistrationErrors = Partial<Record<RegistrationField, string>>;

export const EMPTY_REGISTRATION: RegistrationValues = {
  fullName: '',
  email: '',
  mobile: '',
  dateOfBirth: '',
  password: '',
  confirmPassword: '',
  consent: false,
};

/** Error text as drawn in Figma (specs/B1.1-buyer-registration/design-spec.md, section 3 and 7). */
export const MESSAGES = {
  fullName: 'Enter your full name.',
  email: 'Enter a complete email address, including @ and the domain, like name@example.com.',
  emailEmpty: 'Enter your email address.',
  emailTypo: 'Check your email ending. Did you mean @gmail.com?',
  emailTaken: 'This email already has an account.',
  mobile: 'Enter 10 digits starting with 9 after +63, like 912 345 6789. Do not include the leading 0.',
  mobileEmpty: 'Enter your mobile number: 10 digits starting with 9 after +63.',
  // Not drawn in Figma: wording for an empty or incomplete date (spec gap 9).
  dateOfBirth: 'Enter your date of birth as MM/DD/YYYY.',
  under18: 'You must be 18 or older to register.',
  // Not drawn in Figma: wording for an empty password.
  passwordEmpty: 'Enter a password.',
  // Spec gap 1: the rule wording is still "[set in the SRS]". Shown as drawn; no rule is checked yet.
  passwordRule: 'Use 8–72 characters with at least one letter and one number (maximum 72 UTF-8 bytes).',
  passwordMismatch: 'The passwords do not match. Type the same password again.',
  consent: 'Agree to the Terms and Conditions and Privacy Policy to continue',
} as const;

/**
 * Demo only: typing this email shows the "Email already registered" state.
 * There is no server in this sample.
 */
export const DEMO_TAKEN_EMAIL = 'taken@email.com';

/** Simulated code shown in the Code sent state (Testing Only mode). */
export const DEMO_CODE = '123456';

const EMAIL_SCHEMA = z.email().max(254);

/** Formats typed digits as "000 000 0000". */
export function formatMobile(text: string): string {
  const digits = text.replace(/\D/g, '').slice(0, 10);
  const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 10)].filter(Boolean);
  return parts.join(' ');
}

/** Formats typed digits as "MM/DD/YYYY". */
export function formatDate(text: string): string {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join('/');
}

function parseDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const [month, day, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  if (date > new Date()) return null;
  return date;
}

function ageOn(date: Date, today = new Date()): number {
  let age = today.getFullYear() - date.getFullYear();
  const beforeBirthday =
    today.getMonth() < date.getMonth() ||
    (today.getMonth() === date.getMonth() && today.getDate() < date.getDate());
  if (beforeBirthday) age -= 1;
  return age;
}

/** Checks one field. Returns the error text or undefined. */
export function checkField(field: RegistrationField, values: RegistrationValues): string | undefined {
  switch (field) {
    case 'fullName':
      return values.fullName.trim() ? undefined : MESSAGES.fullName;
    case 'email': {
      const address = values.email.trim();
      if (!address) return MESSAGES.emailEmpty;
      if (!EMAIL_SCHEMA.safeParse(address).success) return MESSAGES.email;
      if (/@gmail\.(co|om|con|cmo)$/i.test(address)) return MESSAGES.emailTypo;
      return undefined;
    }
    case 'mobile':
      if (!values.mobile.trim()) return MESSAGES.mobileEmpty;
      return /^9\d{9}$/.test(values.mobile.replace(/[ -]/g, '')) ? undefined : MESSAGES.mobile;
    case 'dateOfBirth': {
      const date = parseDate(values.dateOfBirth);
      if (!date) return MESSAGES.dateOfBirth;
      return ageOn(date) >= 18 ? undefined : MESSAGES.under18;
    }
    case 'password':
      if (!values.password) return MESSAGES.passwordEmpty;
      return values.password.length >= 8 && values.password.length <= 72
        && /[A-Za-z]/.test(values.password) && /[0-9]/.test(values.password)
        && Array.from(values.password).reduce((bytes, character) => {
          const point = character.codePointAt(0)!;
          return bytes + (point <= 0x7f ? 1 : point <= 0x7ff ? 2 : point <= 0xffff ? 3 : 4);
        }, 0) <= 72 ? undefined : MESSAGES.passwordRule;
    case 'confirmPassword':
      return values.confirmPassword && values.confirmPassword === values.password
        ? undefined
        : MESSAGES.passwordMismatch;
    case 'consent':
      return values.consent ? undefined : MESSAGES.consent;
  }
}

const FIELD_ORDER: RegistrationField[] = [
  'fullName',
  'email',
  'mobile',
  'dateOfBirth',
  'password',
  'confirmPassword',
  'consent',
];

/** Checks every field at once (tapping Create account shows all errors together, AC-B-004). */
export function checkAll(values: RegistrationValues): RegistrationErrors {
  const errors: RegistrationErrors = {};
  for (const field of FIELD_ORDER) {
    const message = checkField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}
