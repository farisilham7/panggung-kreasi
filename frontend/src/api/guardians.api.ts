import api from "./api";

import type { Guardian } from "../features/guardians/types/guardian.types";
import type { GuardianFormData } from "../features/guardians/hooks/useGuardianForm";

interface GuardianApiResponse {
  id: string;
  name: string;
  phone: string;
  address: string;
  createdAt: string;
}

interface GuardianCollectionResponse {
  data: GuardianApiResponse[];
}

/* ===========================
   Mapper
=========================== */

function mapGuardian(item: GuardianApiResponse): Guardian {
  return {
    id: item.id,
    name: item.name,
    phone: item.phone,
    address: item.address,
    createdAt: item.createdAt,
  };
}

/* ===========================
   GET ALL
=========================== */

export async function getGuardians(): Promise<Guardian[]> {
  const response = await api.get<GuardianCollectionResponse>("/guardians");
  return response.data.data.map(mapGuardian);
}

/* ===========================
   GET DETAIL
=========================== */

export async function getGuardian(id: string): Promise<Guardian> {
  const response = await api.get<{ data: GuardianApiResponse }>(`/guardians/${id}`);
  return mapGuardian(response.data.data);
}

/* ===========================
   CREATE
=========================== */

export async function createGuardian(payload: GuardianFormData): Promise<Guardian> {
  const response = await api.post<{ data: GuardianApiResponse }>("/guardians", payload);
  return mapGuardian(response.data.data);
}

/* ===========================
   UPDATE
=========================== */

export async function updateGuardian(id: string, payload: GuardianFormData): Promise<Guardian> {
  const response = await api.put<{ data: GuardianApiResponse }>(`/guardians/${id}`, payload);
  return mapGuardian(response.data.data);
}

/* ===========================
   DELETE
=========================== */

export async function deleteGuardian(id: string): Promise<void> {
  await api.delete(`/guardians/${id}`);
}

/* ===========================
   OPTIONS (dipakai dropdown Student & Invitation form)
=========================== */

export interface GuardianOption {
  id: string;
  name: string;
}

export async function getGuardianOptions(): Promise<GuardianOption[]> {
  const guardians = await getGuardians();
  return guardians.map((guardian) => ({
    id: guardian.id,
    name: guardian.name,
  }));
}
