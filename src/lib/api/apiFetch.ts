
import { authClient } from "../auth-client";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
)
  .trim()
  .replace(/\/+$/, "");

interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // ==========================================
  // 1. GET JWT TOKEN FROM BETTER AUTH
  // ==========================================

  let token: string;

  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      console.error("[API AUTH] Unable to retrieve JWT:", error);
      throw new Error("Please log in to continue.");
    }

    token = data.token;
  } catch (error) {
    console.error("[API AUTH] Token retrieval failed:", error);

    throw new Error(
      error instanceof Error
        ? error.message
        : "Authentication failed. Please log in again."
    );
  }

  // ==========================================
  // 2. PREPARE REQUEST HEADERS
  // ==========================================

  const headers = new Headers(options.headers);

  headers.set("Authorization", `Bearer ${token}`);

  // Add JSON content type when necessary.
  if (
    options.body &&
    !(typeof FormData !== "undefined" &&
      options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  // ==========================================
  // 3. NORMALIZE API ENDPOINT
  // ==========================================

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const requestUrl = `${API_URL}${normalizedEndpoint}`;

  // ==========================================
  // 4. SEND REQUEST
  // ==========================================

  console.log("[API REQUEST]", {
    url: requestUrl,
    method: options.method || "GET",
    hasAuthorization: true,
  });

  let response: Response;

  try {
    response = await fetch(requestUrl, {
      ...options,
      headers,
      credentials: "omit",
    });
  } catch (error) {
    console.error("[API NETWORK ERROR]", error);

    throw new Error(
      "Unable to connect to the server. Please check your internet connection."
    );
  }

  // ==========================================
  // 5. HANDLE EMPTY RESPONSE
  // ==========================================

  if (response.status === 204) {
    return undefined as T;
  }

  // ==========================================
  // 6. PARSE RESPONSE
  // ==========================================

  const responseText = await response.text();

  let result: unknown = null;

  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = responseText;
    }
  }

  // ==========================================
  // 7. HANDLE API ERRORS
  // ==========================================

  if (!response.ok) {
    const errorResult =
      typeof result === "object" && result !== null
        ? (result as ApiErrorResponse)
        : undefined;

    const message =
      errorResult?.message ||
      errorResult?.error ||
      (typeof result === "string" ? result : "") ||
      `Request failed with status ${response.status}`;

    console.error("[API ERROR]", {
      url: requestUrl,
      status: response.status,
      message,
    });

    throw new Error(message);
  }

  // ==========================================
  // 8. RETURN SUCCESS RESPONSE
  // ==========================================

  return result as T;
}
