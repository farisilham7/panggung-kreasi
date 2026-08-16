import type { Invitation } from "../types/invitation.types";


export const invitationDummy: Invitation[] = [
  {
    id: "INV-0001",

    guardianName: "Bapak Rahmat Hidayat",

    studentName: "Ahmad Fauzan",

    token: "PK20260001",

    barcode: "PK-2026-0001",

    qrCode: "",

    attendance: "Menunggu",

    registeredAt: null,

    note: "",

    createdAt: "2026-01-01T08:00:00",
  },

  {
    id: "INV-0002",

    guardianName: "Ibu Siti Nurhayati",

    studentName: "Nabila Azzahra",

    token: "PK20260002",

    barcode: "PK-2026-0002",

    qrCode: "",

    attendance: "Menunggu",

    registeredAt: null,

    note: "",

    createdAt: "2026-01-01T08:05:00",
  },
];