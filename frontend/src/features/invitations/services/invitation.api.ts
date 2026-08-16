import api from "../../../api/api";

import type {
  Invitation,
} from "../types/invitation.types";

interface InvitationResponse {
  data: Invitation;
}

/* ==========================================
 * Invitation API
 * ========================================== */

export async function getInvitationByBarcode(
  barcode: string
): Promise<Invitation | null> {

  const response =
    await api.get<InvitationResponse>(
      `/invitations/scan/${barcode}`
    );

  return response.data.data;
}