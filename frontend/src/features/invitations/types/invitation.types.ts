export type InvitationAttendance =
  | "Menunggu"
  | "Hadir"
  | "Ditolak";

export interface Invitation {

  id: string;

  studentId: string;

  guardianName: string;

  studentName: string;

  token: string;

  barcode: string;

  qrCode: string;

  attendance: InvitationAttendance;

  registeredAt: string | null;

  note: string;

  createdAt: string;

}
