export type ApiFieldError = { field: string; message: string };

type ApiErrorBody = {
  error?: { code?: string; message?: string; details?: ApiFieldError[] };
};

/**
 * Every failure from the API arrives in one shape, so the UI never has to
 * guess: `details` are per-field messages to show under an input, `message` is
 * the sentence to show in the banner.
 */
export class ApiRequestError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: ApiFieldError[];

  constructor(status: number, code: string, message: string, details: ApiFieldError[] = []) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  fieldErrors(): Record<string, string> {
    return this.details.reduce<Record<string, string>>((accumulator, detail) => {
      if (detail.field) accumulator[detail.field] = detail.message;
      return accumulator;
    }, {});
  }
}

/**
 * Requests go to the storefront origin and are proxied to the API by the
 * `rewrites` in next.config.ts. That keeps the session cookie first-party and
 * removes CORS entirely.
 */
export const API_BASE = "/api/v1";

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
      credentials: "include",
    });
  } catch {
    throw new ApiRequestError(
      0,
      "NETWORK_ERROR",
      "Can't reach the API. Make sure the backend is running on port 4000.",
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  let payload: unknown = null;

  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const body = (payload ?? {}) as ApiErrorBody;

    throw new ApiRequestError(
      response.status,
      body.error?.code ?? "REQUEST_FAILED",
      body.error?.message ?? "Something went wrong. Please try again.",
      body.error?.details ?? [],
    );
  }

  return payload as T;
}

/** Only same-site absolute paths are acceptable post-login destinations. */
export function safeNextPath(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("://") || value.includes("\\")) return fallback;
  return value;
}
