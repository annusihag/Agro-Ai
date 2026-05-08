import type {
  AdminDashboardSummary,
  AuthResponse,
  AuthUser,
  DiseasePredictionResult,
  FertilizerRecommendationPayload,
  FertilizerRecommendationResult,
  LoginPayload,
  SignupPayload,
  UserDashboardSummary,
} from "@/types/api";

export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | object | null;
  token?: string | null;
};

export class ApiRequestError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers ?? {});
  const isFormData = options.body instanceof FormData;
  const requestUrl = API_BASE_URL ? `${API_BASE_URL}${path}` : path;

  if (!isFormData && options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  let response: Response;

  try {
    response = await fetch(requestUrl, {
      ...options,
      headers,
      body:
        !options.body || isFormData || typeof options.body === "string"
          ? (options.body as BodyInit | null | undefined)
          : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiRequestError("Cannot connect to the backend API. Start the backend server and try again.", 0);
  }

  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const detail =
      typeof payload?.detail === "string"
        ? payload.detail
        : Array.isArray(payload?.detail)
          ? payload.detail.map((issue: { msg?: string }) => issue.msg).filter(Boolean).join(", ")
          : "Request failed";
    throw new ApiRequestError(detail, response.status);
  }

  return payload as T;
}

export const api = {
  signup: (payload: SignupPayload) => request<AuthResponse>("/api/auth/signup", { method: "POST", body: payload }),
  login: (payload: LoginPayload) => request<AuthResponse>("/api/auth/login", { method: "POST", body: payload }),
  getCurrentUser: (token: string) => request<AuthUser>("/api/auth/me", { token }),
  getDashboardSummary: (token: string) => request<UserDashboardSummary>("/api/dashboard/summary", { token }),
  getAdminSummary: (token: string) => request<AdminDashboardSummary>("/api/admin/summary", { token }),
  predictDisease: (token: string, body: FormData) =>
    request<DiseasePredictionResult>("/api/disease/predict", { method: "POST", body, token }),
  recommendFertilizer: (token: string, payload: FertilizerRecommendationPayload) =>
    request<FertilizerRecommendationResult>("/api/fertilizer/recommend", { method: "POST", body: payload, token }),
};
