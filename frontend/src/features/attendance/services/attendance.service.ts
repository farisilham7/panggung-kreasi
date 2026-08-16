import {
  registerAttendance as registerAttendanceApi,
} from "../../../api";

import type {
  AttendanceRequest,
  AttendanceResponse,
} from "../types/attendance.types";

export async function registerAttendance(
  request: AttendanceRequest
): Promise<AttendanceResponse> {
  return await registerAttendanceApi(request);
}