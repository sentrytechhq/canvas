import { z } from "zod";
export const uuid = z.uuid();
export const savedAddress = z.object({
  province: z.string().trim().min(1).max(100),
  cityMunicipality: z.string().trim().min(1).max(100),
  barangay: z.string().trim().min(1).max(100),
  street: z.string().trim().min(1).max(255),
  addressDetails: z.string().trim().max(255).optional(),
}).strict();
export const password = z
  .string()
  .min(8)
  .max(72)
  .regex(/[A-Za-z]/)
  .regex(/[0-9]/)
  .refine(
    (v) => Buffer.byteLength(v, "utf8") <= 72,
    "Password exceeds 72 UTF-8 bytes.",
  );
export const mobile = z
  .string()
  .transform((v) => v.replace(/[ -]/g, ""))
  .transform((v) => (v.startsWith("09") ? `+63${v.slice(1)}` : v))
  .pipe(z.string().regex(/^\+639\d{9}$/));
export const email = z
  .email()
  .max(254)
  .transform((v) => v.toLowerCase());
export const fullName = z
  .string()
  .trim()
  .min(2)
  .max(100)
  .regex(/^[\p{L} .'-]+$/u);
export const money = z.string().regex(/^\d{1,14}(\.\d{1,2})?$/);
export function adult(dob: string, now = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return false;
  const date = new Date(`${dob}T00:00:00Z`);
  if (
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dob
  )
    return false;
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [y, m, d] = today.split("-").map(Number);
  return (
    dob <=
    `${y! - 18}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`
  );
}
export const registration = z
  .object({
    fullName,
    email,
    mobile,
    dateOfBirth: z.iso
      .date()
      .refine((v) => adult(v), "You must be 18 or older to register."),
    password,
    passwordConfirmation: z.string(),
    acceptances: z
      .array(
        z
          .object({
            documentType: z.enum(["terms", "privacy_notice"]),
            version: z.string().min(1).max(20),
          })
          .strict(),
      )
      .length(2),
  })
  .strict()
  .refine((v) => v.password === v.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: "Passwords do not match.",
  })
  .refine(
    (v) => new Set(v.acceptances.map((a) => a.documentType)).size === 2,
    "Both document acceptances are required.",
  );
