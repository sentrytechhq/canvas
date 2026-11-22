import { getDocumentAsync } from 'expo-document-picker';
import { File } from 'expo-file-system';
import { cacheDirectory, copyAsync, deleteAsync, EncodingType, getInfoAsync, readAsStringAsync } from 'expo-file-system/legacy';
import { Platform } from 'react-native';

import { authorized, CanvasApiError } from './canvas-api';

type Kind = 'report' | 'product' | 'permit' | 'logo' | 'banner';

export type UploadStage = 'selecting' | 'reading' | 'uploading';

// React Native runtimes do not all provide the browser atob helper.
export function decodeFileBase64(value: string): ArrayBuffer {
  const text = value.replace(/\s/g, '');
  const padding = text.endsWith('==') ? 2 : text.endsWith('=') ? 1 : 0;
  if (text.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(text) || text.slice(0, text.length - padding).includes('=')) throw new Error('Invalid file encoding');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const output = new Uint8Array(text.length / 4 * 3 - padding);
  let position = 0;
  for (let index = 0; index < text.length; index += 4) {
    const bits = (alphabet.indexOf(text[index]) << 18) | (alphabet.indexOf(text[index + 1]) << 12)
      | ((text[index + 2] === '=' ? 0 : alphabet.indexOf(text[index + 2])) << 6)
      | (text[index + 3] === '=' ? 0 : alphabet.indexOf(text[index + 3]));
    if (position < output.length) output[position++] = bits >> 16 & 255;
    if (position < output.length) output[position++] = bits >> 8 & 255;
    if (position < output.length) output[position++] = bits & 255;
  }
  return output.buffer;
}

export async function selectCanvasFile(kind: Kind, onStage?: (stage: UploadStage) => void) {
  const type = ['image/jpeg', 'image/png'];
  if (kind === 'permit') type.push('application/pdf');
  onStage?.('selecting');
  let selected;
  // On Android retain the picker-granted content URI. Expo Go may put picker
  // cache copies outside the experience-scoped filesystem's readable directory.
  // Consume the granted URI immediately; only bytes are retained for upload.
  try { selected = await getDocumentAsync({type, copyToCacheDirectory: Platform.OS !== 'android'}); }
  catch { throw new CanvasApiError(0, 'FILE_PICKER', 'Could not open the file picker. Try choosing the file again.'); }
  if (selected.canceled) return undefined;
  const asset = selected.assets[0];
  const limit = (kind === 'permit' ? 10 : 5) * 1024 * 1024;
  if (asset.size !== undefined && (asset.size <= 0 || asset.size > limit)) {
    throw new CanvasApiError(413, 'FILE_SIZE', `Choose a nonempty file no larger than ${kind === 'permit' ? 10 : 5} MB.`);
  }
  onStage?.('reading');
  let bytes: ArrayBuffer;
  try {
    if (Platform.OS === 'android' && asset.uri.startsWith('content://')) {
      if (!cacheDirectory) throw new Error('App cache is unavailable. Reopen Expo Go.');
      const localUri = cacheDirectory + `canvas-upload-${Date.now()}-${Math.random().toString(36).slice(2)}.bin`;
      try {
        // Legacy copyAsync supports arbitrary content providers; readAsStringAsync
        // only reads local files and selected SAF providers on Android.
        await copyAsync({from: asset.uri, to: localUri});
        const info = await getInfoAsync(localUri);
        if (!info.exists || info.isDirectory) throw new Error('The selected file was not copied.');
        if (!info.size || info.size > limit) throw new CanvasApiError(413, 'FILE_SIZE', `Choose a nonempty file no larger than ${kind === 'permit' ? 10 : 5} MB.`);
        bytes = decodeFileBase64(await readAsStringAsync(localUri, {encoding: EncodingType.Base64}));
      } finally {
        // Only remove our uniquely named staging copy, never the selected original.
        await deleteAsync(localUri, {idempotent: true}).catch(() => undefined);
      }
    } else if (asset.file) bytes = await asset.file.arrayBuffer();
    else {
      try {
        const file = new File(asset.uri);
        try { bytes = await file.arrayBuffer(); }
        catch { bytes = new Uint8Array(file.bytesSync()).buffer; }
      }
      catch {
        // Expo Go/native File capabilities can differ; use the cached URI fallback.
        const base64 = await readAsStringAsync(asset.uri, {encoding: EncodingType.Base64});
        bytes = decodeFileBase64(base64);
      }
    }
  } catch (error) {
    if (error instanceof CanvasApiError) throw error;
    const detail = typeof __DEV__ !== 'undefined' && __DEV__ && error instanceof Error
      ? ' Reader: ' + error.message.replace(/(?:file|content):\/\/\S+/g, '[local file]').slice(0, 180) : '';
    throw new CanvasApiError(0, 'FILE_READ', 'Could not read this file. Choose a file saved on your device and try again.' + detail);
  }
  if (!bytes.byteLength || bytes.byteLength > limit) throw new CanvasApiError(413, 'FILE_SIZE', `Choose a nonempty file no larger than ${kind === 'permit' ? 10 : 5} MB.`);
  const data = new Uint8Array(bytes);
  const png = [137,80,78,71,13,10,26,10].every((value, index) => data[index] === value);
  const jpeg = data[0] === 255 && data[1] === 216 && data[2] === 255;
  const pdf = kind === 'permit' && [37,80,68,70,45].every((value, index) => data[index] === value);
  if (!png && !jpeg && !pdf) throw new CanvasApiError(422, 'FILE_TYPE', kind === 'permit' ? 'Choose a PDF, PNG or JPEG permit.' : 'Choose a PNG or JPEG image.');
  return {name: asset.name, bytes};
}

export async function uploadCanvasFile(kind: Kind, onStage?: (stage: UploadStage) => void) {
  const file = await selectCanvasFile(kind, onStage);
  if (!file) return undefined;
  onStage?.('uploading');
  const saved = await authorized<{path: string}>('/files/' + kind, 'POST', file.bytes);
  if (!saved.path) throw new CanvasApiError(502, 'UPLOAD_UNCONFIRMED', 'The upload could not be confirmed. Try again.');
  return {name: file.name, path: saved.path};
}
