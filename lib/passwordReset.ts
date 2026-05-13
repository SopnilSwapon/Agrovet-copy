import { API_BASE_URL } from "@/lib/constants";

export const PASSWORD_RESET_EMAIL_KEY = "password-reset-email";
export const PASSWORD_RESET_TOKEN_KEY = "password-reset-token";

export type PasswordResetResponse = {
  error?: boolean;
  message?: string;
  reset_token?: string;
};

export async function passwordResetRequest<TBody>(
  endpoint: string,
  body: TBody,
) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => ({
    message: response.statusText,
  }))) as PasswordResetResponse;

  if (!response.ok || data.error) {
    throw data;
  }

  return data;
}
