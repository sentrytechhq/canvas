import { router } from 'expo-router';

/**
 * B1.4 / S1.4 Sign out (frontend only): clear the history so Back cannot return
 * to account screens, then open Sign in with the role tab and an empty form
 * (navigation.md 1.6, 3.4: replace, not push).
 */
export function signOut(role: 'buyer' | 'seller') {
  if (router.canDismiss()) router.dismissAll();
  router.replace({ pathname: '/sign-in', params: { role } });
}
