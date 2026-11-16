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
  email: 'Enter a valid email address, like name@email.com',
  emailTaken: 'This email already has an account.',
  mobile: 'Enter a mobile number like +63 000 000 0000.',
  // Not drawn in Figma: wording for an empty or incomplete date (spec gap 9).
  dateOfBirth: 'Enter your date of birth as MM/DD/YYYY.',
  under18: 'You must be 18 or older to register.',
  // Not drawn in Figma: wording for an empty password.
  passwordEmpty: 'Enter a password.',
  // Spec gap 1: the rule wording is still "[set in the SRS]". Shown as drawn; no rule is checked yet.
  passwordRule: 'This password does not meet the password rule: [set in the SRS].',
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    case 'email':
      return EMAIL_PATTERN.test(values.email.trim()) ? undefined : MESSAGES.email;
    case 'mobile':
      return values.mobile.replace(/\D/g, '').length === 10 ? undefined : MESSAGES.mobile;
    case 'dateOfBirth': {
      const date = parseDate(values.dateOfBirth);
      if (!date) return MESSAGES.dateOfBirth;
      return ageOn(date) >= 18 ? undefined : MESSAGES.under18;
    }
    case 'password':
      return values.password ? undefined : MESSAGES.passwordEmpty;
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
