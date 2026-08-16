export const BARCODE_OPTIONS = {
  format: "CODE128",

  width: 2,

  height: 80,

  displayValue: true,

  fontSize: 16,

  margin: 10,

  background: "#FFFFFF",

  lineColor: "#000000",
} as const;

/* ==========================
 * Barcode Validation
 * ========================== */

export const isValidBarcode = (
  value: string
) => {
  // Format asli dari backend (InvitationController@store):
  // "PK-" + tahun (4 digit) + "-" + nomor urut (dipad 4 digit,
  // tapi bisa lebih panjang kalau sudah lewat 9999 undangan).
  // Sebelumnya regex ini salah mengharuskan 6 karakter acak
  // (A-Z0-9), padahal backend generate angka urut biasa —
  // akibatnya SEMUA barcode asli selalu ditolak sebagai "invalid".
  return /^PK-\d{4}-\d{4,}$/.test(
    value
  );
};

/* ==========================
 * Barcode Filename
 * ========================== */

export const getBarcodeFilename = (
  token: string
) => {
  return `barcode-${token}.png`;
};