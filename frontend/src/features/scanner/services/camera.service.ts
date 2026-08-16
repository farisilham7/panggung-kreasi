import type {
  CameraDevice,
} from "../types/scanner.types";

/* ==========================================
 * Check Browser Support
 * ========================================== */

export const isCameraSupported =
  () => {
    return Boolean(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia
    );
  };

/* ==========================================
 * Request Camera Stream
 * ========================================== */

export const requestCamera = async (
  deviceId?: string
) => {
  return navigator.mediaDevices.getUserMedia({
    video: deviceId
      ? {
          deviceId: {
            exact: deviceId,
          },
        }
      : true,

    audio: false,
  });
};

/* ==========================================
 * Request Camera Permission
 * ========================================== */

export const requestCameraPermission =
  async () => {
    const stream =
      await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

    stream
      .getTracks()
      .forEach((track) => track.stop());
  };

/* ==========================================
 * Get Available Cameras
 * ========================================== */

export const getCameraDevices =
  async (): Promise<
    CameraDevice[]
  > => {
    const devices =
      await navigator.mediaDevices.enumerateDevices();

    return devices
      .filter(
        (device) =>
          device.kind ===
          "videoinput"
      )
      .map((device) => ({
        id: device.deviceId,
        label:
          device.label ||
          "Unknown Camera",
      }));
  };

/* ==========================================
 * Stop Camera Stream
 * ========================================== */

export const stopCamera =
  (stream: MediaStream | null) => {
    if (!stream) return;

    stream
      .getTracks()
      .forEach((track) =>
        track.stop()
      );
  };