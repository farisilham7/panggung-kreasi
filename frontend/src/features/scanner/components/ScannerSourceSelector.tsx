import { Camera, ScanBarcode, Video } from "lucide-react";

import type { CameraDevice, ScannerSource } from "../types/scanner.types";

interface ScannerSourceSelectorProps {
  source: ScannerSource;
  onChange: (source: ScannerSource) => void;

  /* Pemilihan kamera (hanya relevan saat source === "camera") */
  cameraDevices: CameraDevice[];
  selectedDeviceId?: string;
  onSelectDevice: (deviceId: string) => void;
  loadingDevices: boolean;
  deviceError: string | null;
}

export default function ScannerSourceSelector({
  source,
  onChange,
  cameraDevices,
  selectedDeviceId,
  onSelectDevice,
  loadingDevices,
  deviceError,
}: ScannerSourceSelectorProps) {
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-primary">Sumber Scanner</h3>

      <p className="mt-2 text-sm text-text-secondary">
        Pilih perangkat yang akan digunakan untuk melakukan pemindaian barcode.
      </p>

      <div className="mt-6 space-y-3">
        {/* Camera (Webcam USB / Kamera Laptop) */}

        <button
          type="button"
          onClick={() => onChange("camera")}
          className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-300 ${
            source === "camera"
              ? "border-primary bg-primary/5"
              : "border-border bg-white hover:border-primary/30"
          }`}
        >
          <Camera size={22} className="shrink-0" />

          <div>
            <p className="font-semibold">Kamera</p>
            <span className="text-sm text-text-secondary">
              Webcam USB / Kamera Bawaan Laptop
            </span>
          </div>
        </button>

        {/* Pemilihan Kamera — hanya muncul kalau sumber "Kamera" aktif */}

        {source === "camera" && (
          <div className="rounded-2xl border border-dashed border-border bg-secondary/20 p-4">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
              <Video size={16} />
              Pilih Kamera
            </label>

            {loadingDevices ? (
              <p className="text-sm text-text-secondary">
                Memuat daftar kamera...
              </p>
            ) : deviceError ? (
              <p className="text-sm text-red-600">{deviceError}</p>
            ) : cameraDevices.length === 0 ? (
              <p className="text-sm text-text-secondary">
                Tidak ada kamera terdeteksi.
              </p>
            ) : (
              <select
                value={selectedDeviceId ?? ""}
                onChange={(e) => onSelectDevice(e.target.value)}
                className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
              >
                {cameraDevices.map((device, index) => (
                  <option key={device.id} value={device.id}>
                    {device.label || `Kamera ${index + 1}`}
                  </option>
                ))}
              </select>
            )}

            {cameraDevices.length > 1 && (
              <p className="mt-2 text-xs text-text-secondary">
                Terdeteksi {cameraDevices.length} kamera — pilih yang mau
                dipakai (mis. webcam USB eksternal vs kamera bawaan laptop).
              </p>
            )}
          </div>
        )}

        {/* Barcode Scanner (USB/Bluetooth) */}

        <button
          type="button"
          onClick={() => onChange("barcode-scanner")}
          className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-300 ${
            source === "barcode-scanner"
              ? "border-primary bg-primary/5"
              : "border-border bg-white hover:border-primary/30"
          }`}
        >
          <ScanBarcode size={22} className="shrink-0" />

          <div>
            <p className="font-semibold">Barcode Scanner</p>
            <span className="text-sm text-text-secondary">USB / Bluetooth</span>
          </div>
        </button>
      </div>
    </div>
  );
}
