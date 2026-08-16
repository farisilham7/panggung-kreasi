import api from "./api";

import type { Invitation } from "../features/invitations/types/invitation.types";

/* ===========================
   API Response
=========================== */

interface InvitationApiResponse {
  id: string;
  studentId: string;
  studentName: string;
  guardianName: string;
  token: string;
  barcode: string | null;
  qrCode: string | null;
  attendance: "Menunggu" | "Hadir" | "Ditolak";
  registeredAt: string | null;
  note: string | null;
  createdAt: string;
}

interface InvitationCollectionResponse {
  data: InvitationApiResponse[];
}

/* ===========================
   Mapper
=========================== */

function mapInvitation(item: InvitationApiResponse): Invitation {
  return {
    id: item.id,
    studentId: item.studentId,
    guardianName: item.guardianName,
    studentName: item.studentName,
    token: item.token,
    barcode: item.barcode ?? "",
    qrCode: item.qrCode ?? "",
    attendance: item.attendance,
    registeredAt: item.registeredAt,
    note: item.note ?? "",
    createdAt: item.createdAt,
  };
}

/* ===========================
   GET ALL
=========================== */

export async function getInvitations(): Promise<Invitation[]> {
  const response = await api.get<InvitationCollectionResponse>("/invitations");
  return response.data.data.map(mapInvitation);
}

/* ===========================
   CREATE
=========================== */

export interface CreateInvitationRequest {
  studentId: string;
}

export async function createInvitationApi(
  payload: CreateInvitationRequest
): Promise<Invitation> {
  const response = await api.post<{ data: InvitationApiResponse }>("/invitations", {
    student_id: payload.studentId,
  });

  return mapInvitation(response.data.data);
}

/* ===========================
   UPDATE
=========================== */

export async function updateInvitationApi(
  id: string,
  payload: CreateInvitationRequest
): Promise<Invitation> {
  const response = await api.put<{ data: InvitationApiResponse }>(`/invitations/${id}`, {
    student_id: payload.studentId,
  });

  return mapInvitation(response.data.data);
}

/* ===========================
   DELETE
=========================== */

export async function deleteInvitationApi(id: string): Promise<void> {
  await api.delete(`/invitations/${id}`);
}

/* ===========================
   FIND BY BARCODE (Scanner)
=========================== */

export async function findInvitationByBarcode(barcode: string): Promise<Invitation> {
  const response = await api.get<{ data: InvitationApiResponse }>(
    `/invitations/scan/${barcode}`
  );

  return mapInvitation(response.data.data);
}
