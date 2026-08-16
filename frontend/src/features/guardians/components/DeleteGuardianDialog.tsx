import {
  AnimatePresence,
  motion,
} from "framer-motion";

import Button from "../../../components/ui/Button";

interface DeleteGuardianDialogProps {
  open: boolean;

  guardianName?: string;

  loading?: boolean;

  onCancel: () => void;

  onConfirm: () => void;
}

export default function DeleteGuardianDialog({
  open,
  guardianName,
  loading = false,
  onCancel,
  onConfirm,
}: DeleteGuardianDialogProps) {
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
            className="
              fixed
              inset-0
              z-40

              bg-black/40
              backdrop-blur-sm
            "
            onClick={onCancel}
          />

          {/* Dialog */}

          <motion.div
            initial={{
              opacity: 0,
              scale: .95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: .95,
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
                w-full
                max-w-md

                rounded-3xl

                bg-white

                p-8

                shadow-2xl
              "
            >
              <h2
                className="
                  text-2xl
                  font-bold
                  text-red-600
                "
              >
                Hapus Data Wali
              </h2>

              <p
                className="
                  mt-4

                  leading-relaxed

                  text-text-secondary
                "
              >
                Apakah kamu yakin ingin menghapus
                data wali
                <span className="font-semibold text-primary">
                  {" "}
                  {guardianName}
                </span>
                ?
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  text-red-500
                "
              >
                Tindakan ini tidak dapat dibatalkan.
              </p>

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
                  onClick={onCancel}
                  disabled={loading}
                >
                  Batal
                </Button>

                <Button
                  variant="danger"
                  onClick={onConfirm}
                  disabled={loading}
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