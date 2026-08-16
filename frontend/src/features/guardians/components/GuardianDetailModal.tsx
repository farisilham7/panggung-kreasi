import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { X } from "lucide-react";

import Button from "../../../components/ui/Button";

import type { Guardian } from "../types/guardian.types";

interface GuardianDetailModalProps {
  open: boolean;

  guardian: Guardian | null;

  onClose: () => void;
}

export default function GuardianDetailModal({
  open,
  guardian,
  onClose,
}: GuardianDetailModalProps) {
  if (!guardian) {
    return null;
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-40

              bg-black/40
              backdrop-blur-sm
            "
          />

          {/* Modal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: .96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: .96,
            }}
            className="
              fixed
              inset-0
              z-50

              flex
              items-center
              justify-center

              p-6
            "
          >
            <div
  className="
    flex
    max-h-[90vh]
    w-full
    max-w-2xl
    flex-col

    overflow-hidden

    rounded-3xl

    bg-white

    shadow-2xl
  "
>
              {/* Header */}

              <div
                className="
                  flex
                  items-center
                  justify-between

                  border-b

                  px-8
                  py-6
                "
              >
                <div>

                  <h2
                    className="
                      text-3xl
                      font-bold
                      text-primary
                    "
                  >
                    Detail Wali
                  </h2>

                  <p
                    className="
                      mt-2
                      text-text-secondary
                    "
                  >
                    Informasi lengkap data wali.
                  </p>

                </div>

                <button
                  onClick={onClose}
                  className="
                    rounded-xl
                    p-2

                    hover:bg-secondary
                  "
                >
                  <X size={24} />
                </button>

              </div>

              {/* Body */}

              <div
  className="
    grid
    flex-1
    gap-6

    overflow-y-auto

    p-8

    md:grid-cols-2
  "
>
                <DetailItem
                  label="Nama Wali"
                  value={guardian.name || "-"}
                />

                <DetailItem
                  label="Nomor HP"
                  value={guardian.phone || "-"}
                />

                <DetailItem
                  label="Alamat"
                  value={guardian.address || "-"}
                />

                <DetailItem
                  label="Dibuat"
                  value={guardian.createdAt ? new Date(guardian.createdAt).toLocaleString("id-ID") : "-"}
                />
              </div>

              {/* Footer */}

              <div
                className="
                  flex
                  justify-end

                  border-t

                  px-8
                  py-6
                "
              >
                <Button
                  variant="outline"
                  onClick={onClose}
                >
                  Tutup
                </Button>

              </div>

            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface DetailItemProps {
  label: string;

  value?: string;
}

function DetailItem({
  label,
  value,
}: DetailItemProps) {
  return (
    <div>

      <div
        className="
          text-sm
          font-medium

          text-text-secondary
        "
      >
        {label}
      </div>

      <div
        className="
          mt-2

          rounded-2xl

          bg-secondary/40

          px-4
          py-3

          font-semibold
        "
      >
        {value || "-"}
      </div>

    </div>
  );
}