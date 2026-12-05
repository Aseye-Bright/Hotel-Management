import type { AuditAction } from "../types";

export const AUDIT_PATH = "/dashboard/audit";
export const PAGE_SIZE = 20;

export const ACTION_GROUPS: { label: string; actions: AuditAction[] }[] = [
  {
    label: "Sign-in and account",
    actions: ["REGISTER", "LOCAL_LOGIN", "OAUTH_LOGIN", "PASSKEY_LOGIN", "LOGIN_FAILURE", "LOGIN_ATTEMPT", "LOGOUT", "PASSWORD_RESET", "EMAIL_VERIFIED", "EMAIL_CHANGED", "ACCOUNT_SOFT_DELETED", "ACCOUNT_HARD_DELETED", "SOCIAL_LINK", "SOCIAL_UNLINK", "PASSKEY_LINK", "PASSKEY_UNLINK", "TOKEN_REUSE_DETECTED"],
  },
  { label: "Staff", actions: ["STAFF_CREATED", "STAFF_ROLE_CHANGED", "STAFF_DEACTIVATED"] },
  { label: "Rooms", actions: ["ROOM_CREATED", "ROOM_UPDATED", "ROOM_STATUS_CHANGED", "ROOM_DELETED", "ROOM_IMAGE_ADDED", "ROOM_IMAGE_DELETED", "ROOM_COVER_CHANGED"] },
  { label: "Guests", actions: ["GUEST_CREATED", "GUEST_UPDATED", "GUEST_DELETED"] },
  { label: "Reservations", actions: ["RESERVATION_CREATED", "RESERVATION_CANCELLED", "RESERVATION_CHECKED_IN", "RESERVATION_CHECKED_OUT"] },
  { label: "Billing and payments", actions: ["INVOICE_CREATED", "INVOICE_PAID", "PAYMENT_SUBMITTED", "PAYMENT_CONFIRMED", "PAYMENT_REJECTED", "PAYMENT_REFUNDED"] },
  { label: "Settings", actions: ["SETTINGS_UPDATED"] },
];

export const ACTIONS: AuditAction[] = ACTION_GROUPS.flatMap((g) => g.actions);

/** ROOM_IMAGE_ADDED becomes "Room image added". */
export function actionLabel(a?: AuditAction) {
  if (!a) return "Unknown";
  const s = a.toLowerCase().replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const WARN = new Set<AuditAction>(["LOGIN_FAILURE", "TOKEN_REUSE_DETECTED", "ACCOUNT_SOFT_DELETED", "ACCOUNT_HARD_DELETED", "STAFF_DEACTIVATED", "ROOM_DELETED", "GUEST_DELETED", "RESERVATION_CANCELLED", "PAYMENT_REJECTED"]);

export function actionTone(a?: AuditAction) {
  return a && WARN.has(a) ? "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]" : "bg-muted text-muted-foreground";
}