import {
  Html5Qrcode,
  Html5QrcodeSupportedFormats,
} from "html5-qrcode";

const SCANNER_ELEMENT_ID = "scanner-reader";

/* ==========================================
 * Scanner Instance
 * ========================================== */

let scanner: Html5Qrcode | null =
  null;

/* ==========================================
 * Create Scanner
 * ========================================== */

export const createScanner = (
  elementId: string
) => {
  if (!scanner) {
    scanner = new Html5Qrcode(
      elementId,
      {
        formatsToSupport: [
          Html5QrcodeSupportedFormats.QR_CODE,
        ],
        useBarCodeDetectorIfSupported: true,
        verbose: false,
      }
    );
  }

  return scanner;
};

/* ==========================================
 * Start Scanner
 * ========================================== */

export const startScanner =
  async (
    elementId: string,
    cameraId: string,
    onSuccess: (
      decodedText: string
    ) => void,
    onError?: (
      error: string
    ) => void
  ) => {
    const instance =
      createScanner(elementId);

    const videoConstraints = {
      width: { ideal: 1920 },
      height: { ideal: 1080 },
      advanced: [{ focusMode: "continuous" }],
    } as MediaTrackConstraints;

    /*
    ===========================
    Passing objek constraint EKSPLISIT ({ deviceId: { exact }})
    alih-alih string ID mentah — ini pola yang didokumentasikan
    resmi oleh html5-qrcode dan lebih konsisten dipatuhi browser
    dibanding passing string ID langsung, terutama saat berpindah
    antar kamera fisik yang berbeda.
    ===========================
    */
    await instance.start(
      { deviceId: { exact: cameraId } },
      {
        fps: 15,

        qrbox: (
          viewfinderWidth,
          viewfinderHeight
        ) => {
          const minEdge = Math.min(
            viewfinderWidth,
            viewfinderHeight
          );

          const boxSize = Math.floor(
            minEdge * 0.7
          );

          return {
            width: boxSize,
            height: boxSize,
          };
        },

        videoConstraints,
      },
      (decodedText) => {
        onSuccess(decodedText);
      },
      (errorMessage) => {
        onError?.(errorMessage);
      }
    );
  };

/* ==========================================
 * Stop Scanner
 * ========================================== */

export const stopScanner =
  async () => {
    if (
      scanner &&
      scanner.isScanning
    ) {
      try {
        await scanner.stop();
      } catch {
        // Kalau stop() gagal (mis. state internal library sudah
        // berantakan), tetap lanjut ke pembersihan paksa di bawah.
      }

      try {
        await scanner.clear();
      } catch {
        // sama seperti di atas — jangan sampai error di sini
        // menghalangi pembersihan paksa elemen DOM.
      }
    }

    scanner = null;

    /*
    ===========================
    PEMBERSIHAN PAKSA — beberapa kombinasi browser/driver kamera
    (khususnya di Windows) tetap menyisakan elemen <video>/<canvas>
    lama di dalam elemen target walau scanner.clear() bawaan
    library sudah dipanggil. Efeknya: preview kelihatan "macet" di
    kamera sebelumnya walau proses stop sudah selesai secara logic.
    Ini jaring pengaman terakhir supaya elemen benar-benar kosong
    sebelum kamera baru diminta.
    ===========================
    */
    const target = document.getElementById(
      SCANNER_ELEMENT_ID
    );

    if (target) {
      target.innerHTML = "";
    }
  };
