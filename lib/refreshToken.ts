import { API_BASE_URL } from "@/lib/constants";

type RefreshTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  accessToken?: string;
  refreshToken?: string;
  data?: {
    access_token?: string;
    refresh_token?: string;
    accessToken?: string;
    refreshToken?: string;
  };
};

export const tryRefreshToken = async ({
  refreshToken,
  setTokens,
}: {
  refreshToken: string | null;
  setTokens: (accessToken: string | null, refreshToken: string | null) => void;
}) => {
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/employee/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshToken}`,
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (!response.ok) return false;

    const data = (await response.json()) as RefreshTokenResponse;
    const accessToken =
      data.access_token ??
      data.accessToken ??
      data.data?.access_token ??
      data.data?.accessToken ??
      null;
    const nextRefreshToken =
      data.refresh_token ??
      data.refreshToken ??
      data.data?.refresh_token ??
      data.data?.refreshToken ??
      refreshToken;

    if (!accessToken) return false;

    setTokens(accessToken, nextRefreshToken);

    return true;
  } catch {
    return false;
  }
};
