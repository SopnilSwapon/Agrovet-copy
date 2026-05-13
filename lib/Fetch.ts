import { useAuthStore } from "@/store/global/auth";
import { useGlobalStore } from "@/store/global/store";
import type { ApiError } from "@/types/auth";
import { tryRefreshToken } from "./refreshToken";

interface FetchProps {
  method: string;
  url: URL | RequestInfo;
  abortController?: AbortController;
  body?: unknown;
  multipart?: boolean;
  useCookie?: boolean;
  isRetry?: boolean;
  skipAuthRedirect?: boolean;
}

const Fetch = async <TResponseData>({
  method,
  url,
  body,
  multipart,
  abortController,
  useCookie = false,
  isRetry = false,
  skipAuthRedirect = false,
}: FetchProps): Promise<TResponseData> => {
  const { accessToken, refreshToken, setTokens, clearAccessToken } =
    useAuthStore.getState();
  const { clearState } = useGlobalStore.getState();

  const headers: HeadersInit = {};

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  if (!multipart) {
    headers["Content-Type"] = "application/json";
  }

  const options: RequestInit = {
    method,
    headers,
    signal: abortController?.signal,
    body: multipart ? (body as BodyInit) : JSON.stringify(body),
    credentials: useCookie ? "include" : "omit",
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({
      message: response.statusText,
    }));

    if (!response.ok) {
      const error = { ...data, statusCode: response.status };

      if (response.status === 401 && accessToken && !isRetry) {
        const refreshed = await tryRefreshToken({
          refreshToken,
          setTokens,
        });

        if (refreshed) {
          return Fetch<TResponseData>({
            method,
            url,
            body,
            multipart,
            abortController,
            useCookie,
            isRetry: true,
            skipAuthRedirect,
          });
        }
      }

      if (response.status === 401 && !skipAuthRedirect) {
        clearAccessToken();
        clearState();

        if (typeof window !== "undefined") {
          window.location.href = "/";
        }
      }

      if (response.status === 403 && typeof window !== "undefined") {
        window.location.href = "/access-denied";
      }

      throw error;
    }

    return data;
  } catch (error) {
    if (
      typeof window !== "undefined" &&
      !window.navigator.onLine &&
      !(abortController && abortController.signal.aborted)
    ) {
      throw { message: "You're currently offline." } as ApiError;
    }

    throw error;
  }
};

export default Fetch;
