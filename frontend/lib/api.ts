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

/**
 * One response reading path for every call: 204, JSON parse, and the shared
 * error envelope all behave identically for JSON and multipart requests.
 */
async function unwrap<T>(response: Response): Promise<T> {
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
    // A non-JSON error body means the request never reached the API: the proxy
    // target is down, still booting, or a static host answered with its own 404
    // page. Reporting that as "Something went wrong" hides the one detail that
    // makes it diagnosable.
    if (payload === null) {
      throw new ApiRequestError(
        response.status,
        "API_UNREACHABLE",
        response.status === 404
          ? "We can't reach our server right now (404). Please try again in a moment."
          : `Our server is not responding right now (HTTP ${response.status}). Please try again in a moment.`,
      );
    }

    const body = payload as ApiErrorBody;

    throw new ApiRequestError(
      response.status,
      body.error?.code ?? "REQUEST_FAILED",
      body.error?.message ?? "Something went wrong. Please try again.",
      body.error?.details ?? [],
    );
  }

  return payload as T;
}

function networkError(): ApiRequestError {
  return new ApiRequestError(
    0,
    "NETWORK_ERROR",
    "Can't reach the server. Check your connection and try again.",
  );
}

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
    throw networkError();
  }

  return unwrap<T>(response);
}

/** What `POST /admin/uploads` returns for each stored file. */
export type UploadedImage = {
  path: string;
  url: string;
  thumbPath: string;
  thumbUrl: string;
  width: number;
  height: number;
  bytes: number;
};

/**
 * Multipart upload: `FormData` sets its own boundary, so no Content-Type is
 * written by hand here.
 */
export async function apiUpload(files: File[], folder = "products"): Promise<UploadedImage[]> {
  const body = new FormData();
  for (const file of files) body.append("files", file);

  let response: Response;

  try {
    response = await fetch(`${API_BASE}/admin/uploads?folder=${encodeURIComponent(folder)}`, {
      method: "POST",
      body,
      credentials: "include",
    });
  } catch {
    throw networkError();
  }

  const data = await unwrap<{ images: UploadedImage[] }>(response);

  return data.images;
}

/** Only same-site absolute paths are acceptable post-login destinations. */
export function safeNextPath(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("://") || value.includes("\\")) return fallback;
  return value;
}
