"use server";

import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { clearSession, getTokens, setSession } from "../lib/session";
import { clearUser, setUser } from "../lib/user";
import { NETWORK_ERROR, errorMessage } from "../lib/errors";
import { homeFor, safeNext } from "../lib/redirects";
import type { FormState } from "../types";

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const raw = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = text(formData, "email");
  const password = raw(formData, "password");
  const next = text(formData, "next");
  const values = { email };

  if (!email || !password) return { error: "Enter your email and password.", values };

  let destination: string;
  try {
    const { data, response, error } = await api().POST("/api/v1/auth/login", {
      body: { email, password },
    });
    const token = data?.data?.token;
    if (!response.ok || !token?.access) {
      return { error: errorMessage(error, "Incorrect email or password."), values };
    }
    await setSession(token);
    await setUser(data?.data?.userInfo);
    destination = safeNext(next) ?? homeFor(data?.data?.userInfo?.role);
  } catch {
    return { error: NETWORK_ERROR, values };
  }
  redirect(destination);
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const firstName = text(formData, "firstName");
  const lastName = text(formData, "lastName");
  const email = text(formData, "email");
  const password = raw(formData, "password");
  const confirm = raw(formData, "confirmPassword");
  const values = { firstName, lastName, email };

  const fieldErrors: FormState["fieldErrors"] = {};
  if (!firstName) fieldErrors.firstName = "Enter your first name.";
  if (!lastName) fieldErrors.lastName = "Enter your last name.";
  if (!email) fieldErrors.email = "Enter your email.";
  if (!password) fieldErrors.password = "Choose a password.";
  else if (password !== confirm) fieldErrors.confirmPassword = "Passwords don't match.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  try {
    const { response, error } = await api().POST("/api/v1/portal/auth/register", {
      body: { firstName, lastName, email, password },
    });
    if (!response.ok) {
      return { error: errorMessage(error, "We couldn't create your account."), values };
    }
  } catch {
    return { error: NETWORK_ERROR, values };
  }
  return { ok: true, values: { email } };
}

export async function forgotPasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = text(formData, "email");
  if (!email) return { fieldErrors: { email: "Enter your email." }, values: { email } };

  try {
    const { response, error } = await api().POST("/api/v1/auth/forgot-password", {
      body: { email },
    });
    if (!response.ok) {
      return { error: errorMessage(error, "We couldn't send the reset email."), values: { email } };
    }
  } catch {
    return { error: NETWORK_ERROR, values: { email } };
  }
  return { ok: true, values: { email } };
}

export async function resetPasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const token = text(formData, "token");
  const password = raw(formData, "password");
  const confirm = raw(formData, "confirmPassword");

  if (!token) return { error: "This reset link is missing its token. Request a new one." };
  if (!password) return { fieldErrors: { password: "Choose a new password." } };
  if (password !== confirm) return { fieldErrors: { confirmPassword: "Passwords don't match." } };

  try {
    const { response, error } = await api().POST("/api/v1/auth/reset-password", {
      body: { resetToken: token, newPassword: password },
    });
    if (!response.ok) {
      return { error: errorMessage(error, "This reset link is invalid or has expired.") };
    }
  } catch {
    return { error: NETWORK_ERROR };
  }
  return { ok: true };
}

export async function googleLoginAction(idToken: string, next?: string): Promise<{ error: string } | undefined> {
  if (!idToken) return { error: "Google sign-in didn't return a credential." };

  let destination: string;
  try {
    const { data, response, error } = await api().POST("/api/v1/auth/google", {
      body: { idToken },
    });
    const token = data?.data?.token;
    if (!response.ok || !token?.access) {
      return { error: errorMessage(error, "Google sign-in failed.") };
    }
    await setSession(token);
    await setUser(data?.data?.userInfo);
    destination = safeNext(next) ?? homeFor(data?.data?.userInfo?.role);
  } catch {
    return { error: NETWORK_ERROR };
  }
  redirect(destination);
}

export async function logoutAction(): Promise<void> {
  const { access, refresh } = await getTokens();
  if (refresh) {
    try {
      await api(access).POST("/api/v1/auth/logout", { body: { refreshToken: refresh } });
    } catch {
      // Clear the local session even if the backend can't be reached.
    }
  }
  await clearSession();
  await clearUser();
  redirect("/login");
}
