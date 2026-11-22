import { Alert } from 'react-native';
import { errorMessage, signOut as endSession } from '@/utils/canvas-api';
import { router } from 'expo-router';

export async function signOut(role: 'buyer' | 'seller') {
  try { await endSession(); } catch(error) { Alert.alert('Could not sign out', errorMessage(error)); return; }
  if (router.canDismiss()) router.dismissAll();
  router.replace({ pathname: '/sign-in', params: { role } });
}
