import { useRef, useState } from 'react';

import { Button } from '@/components/canvas';

import { signOut } from './sign-out';

export function SignOutButton({ role }: { role: Parameters<typeof signOut>[0] }) {
  const requestPending = useRef(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    if (requestPending.current) return;
    requestPending.current = true;
    setSigningOut(true);
    try {
      await signOut(role);
    } finally {
      requestPending.current = false;
      setSigningOut(false);
    }
  }

  return (
    <Button
      label={signingOut ? 'Signing out…' : 'Sign out'}
      loading={signingOut}
      type="secondary"
      fullWidth
      onPress={handleSignOut}
    />
  );
}
