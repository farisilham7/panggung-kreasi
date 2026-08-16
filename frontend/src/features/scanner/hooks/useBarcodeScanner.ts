import { useEffect, useState } from "react";

import type {
  CameraDevice,
  ScannerSource,
  ScannerStatus,
} from "../types/scanner.types";

import {
  getCameraDevices,
  requestCameraPermission,
} from "../services/camera.service";

import { startScanner, stopScanner } from "../services/barcode.service";
import { playBeep } from "../services/sound.service";

import { isValidBarcode } from "../../barcode/utils/barcode";

export default function useBarcodeScanner() {
  /* ==========================
   * Scanner Source
   * ========================== */

  const [source, setSourceState] = useState<ScannerSource>("camera");

  /* ==========================
   * Camera Devices (untuk pemilihan kamera)
   * ========================== */

  const [cameraDevices, setCameraDevices] = useState<CameraDevice[]>([]);
  const [deviceId, setDeviceId] = useState<string>();
  const [loadingDevices, setLoadingDevices] = useState(false);
  const [deviceError, setDeviceError] = useState<string | null>(null);

  /* ==========================
   * Status
   * ========================== */

  const [status, setStatus] = useState<ScannerStatus>("idle");

  /* ==========================
   * UI State
   * ========================== */

  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ==========================
   * Scan Result
   * ========================== */

  const [lastResult, setLastResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  /* ==========================
   * Muat daftar kamera yang tersedia
   * (dipanggil begitu sumber "camera" dipilih, supaya user bisa
   * pilih device sebelum klik "Mulai Scan")
   * ========================== */

  const loadCameraDevices = async () => {
    try {
      setLoadingDevices(true);
      setDeviceError(null);

      await requestCameraPermission();

      const devices = await getCameraDevices();
      setCameraDevices(devices);

      setDeviceId((current) => current ?? devices[0]?.id);
    } catch (err) {
      setCameraDevices([]);
      setDeviceError(
        err instanceof Error
          ? err.message
          : "Tidak bisa mengakses daftar kamera. Pastikan izin kamera sudah diberikan."
      );
    } finally {
      setLoadingDevices(false);
    }
  };

  useEffect(() => {
    if (source === "camera" && cameraDevices.length === 0) {
      loadCameraDevices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);

  /* ==========================
   * Handle Decoded Value
   * (dipakai oleh kamera MAUPUN input keyboard dari barcode scanner)
   * ========================== */

  const handleDecoded = (decodedText: string) => {
    if (!isValidBarcode(decodedText)) {
      setLastResult(null);
      setStatus("scanning");
      setError("Barcode tidak valid. Silakan scan kembali.");
      return;
    }

    playBeep();

    setError(null);
    setLastResult(decodedText);
    setStatus("success");
  };

  /* ==========================
   * Start Scanner
   * ========================== */

  const start = async () => {
    try {
      setLoading(true);
      setActive(true);
      setStatus("starting");
      setError(null);

      if (source === "camera") {
        /*
        ===========================
        Pastikan daftar kamera sudah dimuat & gunakan kamera
        yang dipilih user (bukan selalu device pertama)
        ===========================
        */

        let devices = cameraDevices;

        if (devices.length === 0) {
          await requestCameraPermission();
          devices = await getCameraDevices();
          setCameraDevices(devices);
        }

        if (devices.length === 0) {
          throw new Error("Tidak ada kamera yang ditemukan.");
        }

        const cameraId = deviceId ?? devices[0].id;

        await startScanner(
          "scanner-reader",
          cameraId,
          (decodedText) => handleDecoded(decodedText),
          () => {}
        );

        setLoading(false);
        setStatus("scanning");
        return;
      }

      /*
      ===========================
      Barcode Scanner (USB/Bluetooth) — bekerja sebagai keyboard
      (HID device), TIDAK butuh akses kamera sama sekali.
      ===========================
      */

      setLoading(false);
      setStatus("scanning");
    } catch (err) {
      setLoading(false);
      setActive(false);
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Scanner gagal dijalankan."
      );
    }
  };

  /* ==========================
   * Stop Scanner
   * ========================== */

  const stop = async () => {
    if (source === "camera") {
      await stopScanner();
    }

    setActive(false);
    setLoading(false);
    setStatus("idle");
  };

  /* ==========================
   * Reset
   * ========================== */

  const resetResult = () => {
    setLastResult(null);
    setError(null);
  };

  /* ==========================
   * Ganti Sumber
   * (hentikan scanner aktif dulu supaya tidak "nyangkut" kalau
   * pindah sumber di tengah sesi)
   * ========================== */

  const changeSource = (nextSource: ScannerSource) => {
    if (active) {
      stop();
    }

    resetResult();
    setSourceState(nextSource);
  };

  /* ==========================
   * Ganti Kamera yang Dipilih
   * (kalau scanner sedang aktif, restart otomatis pakai kamera baru)
   * ========================== */

  const selectDevice = async (nextDeviceId: string) => {
    /*
    ===========================
    Kalau scanner sedang AKTIF, kamera lama harus benar-benar
    dilepas dulu sebelum minta kamera baru. Sebelumnya urutannya
    "ubah state dulu, baru stop+start" — ini rawan race condition:
    sebagian browser masih "mengunci" ke kamera sebelumnya kalau
    diminta ulang terlalu cepat, jadi video preview kelihatan tidak
    berubah padahal secara teknis sudah diminta ganti device.
    ===========================
    */

    if (active && source === "camera") {
      try {
        await stopScanner();

        // Jeda sebentar supaya hardware kamera benar-benar lepas
        // sebelum diminta ulang dengan device lain.
        await new Promise((resolve) => setTimeout(resolve, 350));

        setDeviceId(nextDeviceId);

        await startScanner(
          "scanner-reader",
          nextDeviceId,
          (decodedText) => handleDecoded(decodedText),
          () => {}
        );
      } catch (err) {
        setDeviceId(nextDeviceId);
        setStatus("error");
        setError(
          err instanceof Error
            ? err.message
            : "Gagal beralih ke kamera yang dipilih. Coba klik \"Mulai Scan\" ulang."
        );
      }

      return;
    }

    setDeviceId(nextDeviceId);
  };

  return {
    source,
    setSource: changeSource,

    /* Camera device selection */
    cameraDevices,
    deviceId,
    selectDevice,
    loadingDevices,
    deviceError,

    status,

    active,

    loading,

    lastResult,

    error,

    start,

    stop,

    resetResult,

    /* Dipanggil oleh input keyboard barcode scanner (bukan kamera) */
    submitManualScan: handleDecoded,
  };
}
