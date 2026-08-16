import { forwardRef } from "react";

import type { Invitation } from "../types/invitation.types";

interface InvitationCardProps {
  invitation: Invitation;
}

const API_URL =
  import.meta.env.VITE_API_URL?.replace(
    "/api",
    ""
  ) ?? "http://127.0.0.1:8000";

const InvitationCard = forwardRef<
  HTMLDivElement,
  InvitationCardProps
>(({ invitation }, ref) => {
  return (
    <div
      ref={ref}
      id="invitation-card"
      className="
        mx-auto
        w-full
        max-w-md
        overflow-hidden
        rounded-3xl
        border
        border-border
        bg-white
        shadow-xl
      "
    >
      {/* Header */}

      <div
        className="
          bg-primary
          px-8
          py-8
          text-center
          text-white
        "
      >
        <h1 className="text-3xl font-bold">
          Panggung Kreasi
        </h1>

        <p className="mt-2 text-white/90">
          Kartu Undangan Resmi
        </p>
      </div>

      {/* Body */}

      <div className="space-y-6 p-8">

        <div>
          <div className="text-sm text-text-secondary">
            Nama Wali
          </div>

          <div className="mt-1 text-xl font-semibold">
            {invitation.guardianName}
          </div>
        </div>

        <div>
          <div className="text-sm text-text-secondary">
            Nama Murid
          </div>

          <div className="mt-1 text-xl font-semibold">
            {invitation.studentName}
          </div>
        </div>

        <div>
          <div className="text-sm text-text-secondary">
            Status Kehadiran
          </div>

          <div
            className={`
              mt-2
              inline-flex
              rounded-full
              px-4
              py-2
              text-sm
              font-semibold
              ${
                invitation.attendance === "Hadir"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }
            `}
          >
            {invitation.attendance}
          </div>
        </div>

        <div className="flex justify-center pt-4">

          <img
            src={`${API_URL}${invitation.qrCode}`}
            alt="QR Code"
            className="
              h-64
              w-64
              rounded-xl
              border
              bg-white
              p-3
            "
          />

        </div>

        <div className="text-center">

          <div className="text-sm text-text-secondary">
            Token Undangan
          </div>

          <div
            className="
              mt-2
              rounded-xl
              bg-secondary
              px-4
              py-3
              font-mono
              text-lg
              font-bold
              tracking-widest
              text-primary
            "
          >
            {invitation.token}
          </div>

        </div>

      </div>

      {/* Footer */}

      <div
        className="
          border-t
          border-border
          bg-secondary/30
          px-6
          py-5
          text-center
        "
      >
        <p className="text-sm text-text-secondary">
          Mohon menunjukkan QR Code ini saat registrasi kehadiran.
        </p>
      </div>

    </div>
  );
});

InvitationCard.displayName =
  "InvitationCard";

export default InvitationCard;