/* ==========================================
 * Attendance Request
 * ========================================== */

export interface AttendanceRequest {
  barcode: string;
}

/* ==========================================
 * Attendance Response
 * ========================================== */

export interface AttendanceResponse {
  success: boolean;
  message: string;
}