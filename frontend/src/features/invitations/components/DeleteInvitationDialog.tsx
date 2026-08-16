import { AnimatePresence, motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";

import Button from "../../../components/ui/Button";

interface DeleteInvitationDialogProps {
  open: boolean;

  invitationName?: string;

  loading?: boolean;

  onCancel: () => void;

  onConfirm: () => void;
}

export default function DeleteInvitationDialog({
  open,
  invitationName,
  loading = false,
  onCancel,
  onConfirm,
}: DeleteInvitationDialogProps) {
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
            transition={{
              duration: 0.2,
            }}
            onClick={onCancel}
            className="
              fixed
              inset-0
              z-40

              bg-black/40
              backdrop-blur-sm
            "
          />

          {/* Dialog */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            transition={{
              duration: 0.2,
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
              onClick={(e) =>
                e.stopPropagation()
              }
              className="
                w-full
                max-w-md

                rounded-3xl

                bg-white

                p-8

                shadow-2xl
              "
            >
              {/* Icon */}

              <div
                className="
                  mx-auto

                  flex
                  h-20
                  w-20
                  items-center
                  justify-center

                  rounded-full

                  bg-red-100
                "
              >
                <TriangleAlert
                  size={40}
                  className="text-red-600"
                />
              </div>

              {/* Title */}

              <h2
                className="
                  mt-6

                  text-center

                  text-2xl
                  font-bold

                  text-primary
                "
              >
                Hapus Data Undangan?
              </h2>

              {/* Description */}

              <p
                className="
                  mt-4

                  text-center

                  leading-7

                  text-text-secondary
                "
              >
                Apakah Anda yakin ingin
                menghapus data undangan
                <br />

                <span className="font-semibold text-primary">
                  "{invitationName}"
                </span>

                ?

                <br />
                <br />

                Tindakan ini tidak dapat
                dibatalkan.
              </p>

              {/* Footer */}

              <div
                className="
                  mt-8

                  flex
                  justify-end
                  gap-3
                "
              >
                <Button
                  variant="outline"
                  disabled={loading}
                  onClick={onCancel}
                >
                  Batal
                </Button>

                <Button
                  variant="danger"
                  disabled={loading}
                  onClick={onConfirm}
                >
                  {loading
                    ? "Menghapus..."
                    : "Hapus"}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}