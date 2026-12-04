export function permitFileError(bytes: ArrayBuffer): string | undefined {
  if (!bytes.byteLength || bytes.byteLength > 10 * 1024 * 1024) return 'Choose a nonempty file no larger than 10 MB.';
  const data = new Uint8Array(bytes);
  const pdf = [37, 80, 68, 70, 45].every((value, index) => data[index] === value);
  const png = [137, 80, 78, 71, 13, 10, 26, 10].every((value, index) => data[index] === value);
  const jpeg = data[0] === 255 && data[1] === 216 && data[2] === 255;
  return pdf || png || jpeg ? undefined : 'This file type is not accepted. Upload a PDF, PNG or JPEG file.';
}
