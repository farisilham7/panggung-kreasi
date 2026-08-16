import api from "./api";

import type { AuthUser, LoginPayload } from "../features/auth/types/auth.types";

interface LoginApiResponse {
  data: {
    token: string;
    user: AuthUser;
  };
}

interface MeApiResponse {
  data: AuthUser;
}

export async function loginApi(payload: LoginPayload) {
  const response = await api.post<LoginApiResponse>("/login", payload);
  return response.data.data;
}

export async function logoutApi(): Promise<void> {
  await api.post("/logout");
}

export async function getMeApi(): Promise<AuthUser> {
  const response = await api.get<MeApiResponse>("/me");
  return response.data.data;
}
