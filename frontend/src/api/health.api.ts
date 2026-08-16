import api from "./api";

export interface HealthResponse {
  success: boolean;
  message: string;
}

export async function healthCheck() {
  const { data } =
    await api.get<HealthResponse>(
      "/health"
    );

  return data;
}