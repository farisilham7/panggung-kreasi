import { useEffect, useRef, useState } from "react";
import { ScanLine } from "lucide-react";

import type { ScannerSource } from "../types/scanner.types";

interface ScannerViewportProps {
  source: ScannerSource;
  active: boolean;
  onManualSubmit: (value: string) => void;
}

export default function ScannerViewport({
  source,
  active,
  onManualSubmit,
}: ScannerViewportProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    if (source === "barcode-scanner" && active) {
      inputRef.current?.focus();
    }
  }, [source, active]);

  /* ==========================================
   * Barcode Scanner (USB/Bluetooth)
   * Device ini "mengetik" hasil scan seperti keyboard, jadi
   * preview-nya berupa kolom input, BUKAN video kamera.
   * ========================================== */

  if (source === "barcode-scanner") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-6 rounded-3xl border border-border bg-white p-12 text-center shadow-sm">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ScanLine size={40} />
        </div>

        <div>
          <p className="text-lg font-bold text-primary">
            {active ? "Menunggu Pindaian..." : "Scanner Belum Aktif"}
          </p>

          <p className="mt-2 max-w-sm text-sm text-text-secondary">
            {active
              ? "Arahkan barcode scanner (USB/Bluetooth) ke kode undangan. Hasil pindaian otomatis terbaca."
              : "Klik \"Mulai Scan\" di panel kiri untuk mengaktifkan kolom input."}
          </p>
        </div>

        <input
          ref={inputRef}
          type="text"
          disabled={!active}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim()) {
              onManualSubmit(value.trim());
              setValue("");
            }
          }}
          placeholder={
            active ? "Pindai barcode di sini..." : "Aktifkan scanner terlebih dahulu"
          }
          className="w-full max-w-md rounded-2xl border border-border px-5 py-3 text-center font-mono outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:bg-secondary/40 disabled:text-text-secondary"
        />
      </div>
    );
  }

  /* ==========================================
   * Kamera (Webcam USB / Laptop) — target div untuk html5-qrcode
   * ========================================== */

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-black shadow-sm">
      <div id="scanner-reader" className="h-[620px] w-full" />
    </div>
  );
}
