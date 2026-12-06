export type EmailFieldErrors = { newEmail?: string; currentPassword?: string };

export type EmailState = {
  ok: boolean;
  message?: string;
  errors?: EmailFieldErrors;
  values?: { newEmail?: string };
} | null;