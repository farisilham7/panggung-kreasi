import api from "./api";

export interface AttendanceRequest {

  barcode: string;

  note?: string;

}

export interface AttendanceResponse {

  success: boolean;

  message: string;

}

export async function registerAttendance(
  request: AttendanceRequest
): Promise<AttendanceResponse> {

  const { data } =
    await api.post<AttendanceResponse>(
      "/attendance/register",
      request
    );

  return data;

}