import {
  getInvitationByBarcode,
} from "./invitation.api";

import type {
  Invitation,
} from "../types/invitation.types";

/* ==========================================
 * Lookup Invitation
 * ========================================== */

export async function findInvitationByBarcode(
  barcode: string
): Promise<Invitation | null> {

  try {

    return await getInvitationByBarcode(
      barcode
    );

  } catch {

    return null;

  }

}