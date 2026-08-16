import {
  User,
  Users,
  Ticket,
  CheckCircle2,
} from "lucide-react";

import type {
  Invitation,
} from "../types/invitation.types";

interface InvitationPreviewCardProps {
  invitation: Invitation;
}

export default function InvitationPreviewCard({
  invitation,
}: InvitationPreviewCardProps) {
  return (
    <div
      className="
        mt-6

        rounded-3xl

        border
        border-border

        bg-white

        p-7

        shadow-sm
      "
    >
      {/* ==========================
          Header
      ========================== */}

      <div
        className="
          flex
          items-center
          gap-3
        "
      >
        <div
          className="
            rounded-full
            bg-primary/10
            p-3
          "
        >
          <Ticket
            size={22}
            className="text-primary"
          />
        </div>

        <div>
          <h3
            className="
              text-xl
              font-bold
              text-primary
            "
          >
            Data Undangan
          </h3>

          <p
            className="
              text-sm
              text-text-secondary
            "
          >
            Barcode berhasil dikenali.
          </p>
        </div>
      </div>

      {/* ==========================
          Content
      ========================== */}

      <div
        className="
          mt-8

          grid

          gap-6

          md:grid-cols-2
        "
      >

        <InfoItem
          icon={<Users size={18} />}
          label="Nama Wali"
          value={invitation.guardianName}
        />

        <InfoItem
          icon={<User size={18} />}
          label="Nama Siswa"
          value={invitation.studentName}
        />

        <InfoItem
          icon={<Ticket size={18} />}
          label="Barcode"
          value={invitation.barcode}
        />

        <InfoItem
          icon={<CheckCircle2 size={18} />}
          label="Status"
          value={invitation.attendance}
        />

      </div>
    </div>
  );
}

interface InfoItemProps {
  icon: React.ReactNode;

  label: string;

  value: string;
}

function InfoItem({
  icon,
  label,
  value,
}: InfoItemProps) {
  return (
    <div
      className="
        rounded-2xl

        border
        border-border

        bg-slate-50

        p-5
      "
    >
      <div
        className="
          flex
          items-center
          gap-2

          text-primary
        "
      >
        {icon}

        <span
          className="
            text-sm
            font-medium
          "
        >
          {label}
        </span>
      </div>

      <p
        className="
          mt-3

          text-lg
          font-bold

          text-primary
        "
      >
        {value}
      </p>
    </div>
  );
}