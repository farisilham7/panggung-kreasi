/* ==========================================
 * Scanner Source
 * ========================================== */

export type ScannerSource = "camera" | "barcode-scanner";

/* ==========================================
 * Scanner Status
 * ========================================== */

export type ScannerStatus =
  | "idle"
  | "starting"
  | "ready"
  | "scanning"
  | "success"
  | "error";

/* ==========================================
 * Camera Device
 * ========================================== */

export interface CameraDevice {
  id: string;
  label: string;
}

/* ==========================================
 * Scanner State
 * ========================================== */

export interface ScannerState {
  source: ScannerSource;
  status: ScannerStatus;
  active: boolean;
  deviceId?: string;
}
