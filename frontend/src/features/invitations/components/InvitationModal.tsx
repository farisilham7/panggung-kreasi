import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import Button from "../../../components/ui/Button";

import useInvitationForm, {
  type InvitationFormData,
} from "../hooks/useInvitationForm";

import { getStudents } from "../../../api/students.api";
import type { Student } from "../../students/types/student.types";

import type { Invitation } from "../types/invitation.types";

interface InvitationModalProps {
  open: boolean;
  mode: "create" | "edit";
  invitation: Invitation | null;
  onClose: () => void;
  onSubmit: (
    data: InvitationFormData
  ) => void;
}

export default function InvitationModal({
  open,
  mode,
  invitation,
  onClose,
  onSubmit,
}: InvitationModalProps) {
  const {
    form,
    errors,
    isSubmitting,
    setField,
    submit,
  } = useInvitationForm(
    invitation,
    open
  );

  const [studentOptions, setStudentOptions] = useState<Student[]>([]);

  useEffect(() => {
    if (!open) return;

    getStudents()
      .then(setStudentOptions)
      .catch(() => setStudentOptions([]));
  }, [open]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow =
      "hidden";

    const handleEscape = (
      e: KeyboardEvent
    ) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow =
        "auto";

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open, onClose]);

  const handleSubmit =
    async () => {
      await submit(async (data) => {
        await onSubmit(data);
      });
    };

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
              scale: 0.96,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            transition={{
              duration: 0.25,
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
                flex
                w-full
                max-w-4xl
                max-h-[90vh]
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
                  border-border

                  px-8
                  py-6
                "
              >
                <div>
                  <h2 className="text-3xl font-bold text-primary">
                    {mode === "create"
                      ? "Tambah Data Undangan"
                      : "Edit Data Undangan"}
                  </h2>

                  <p className="mt-2 text-text-secondary">
                    Lengkapi informasi
                    undangan di bawah ini.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="
                    rounded-xl
                    p-2

                    transition

                    hover:bg-secondary
                  "
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}

              <form
                onSubmit={(e) => {
                  e.preventDefault();

                  void handleSubmit();
                }}
                className="
                  flex
                  flex-1
                  flex-col

                  overflow-hidden
                "
              >
                {/* Body */}

                <div
                  className="
                    flex-1
                    min-h-0

                    overflow-y-auto

                    space-y-8

                    px-8
                    py-8
                  "
                >
                  {/* Pilih Murid */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Murid
                    </label>

                    <select
                      value={form.studentId}
                      onChange={(e) =>
                        setField("studentId", e.target.value)
                      }
                      className={`
                        w-full

                        rounded-2xl

                        border

                        bg-white

                        px-5
                        py-3

                        outline-none

                        transition-all
                        duration-300

                        ${
                          errors.studentId
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    >
                      <option value="">
                        -- Pilih murid --
                      </option>

                      {studentOptions.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.name} — {student.guardianName}
                        </option>
                      ))}
                    </select>

                    <p className="mt-2 text-xs text-text-secondary">
                      Murid belum terdaftar? Tambahkan dulu lewat halaman{" "}
                      <span className="font-semibold">Data Murid</span>.
                    </p>

                    <AnimatePresence>
                      {errors.studentId && (
                        <motion.p
                          initial={{
                            opacity: 0,
                            y: -5,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            y: -5,
                          }}
                          className="
                            mt-2
                            text-sm
                            font-medium
                            text-red-500
                          "
                        >
                          {errors.studentId}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                                {/* Footer */}

                <div
                  className="
                    shrink-0

                    flex
                    items-center
                    justify-end
                    gap-3

                    border-t
                    border-border

                    bg-white

                    px-8
                    py-6
                  "
                >
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    onClick={onClose}
                  >
                    Batal
                  </Button>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-w-[170px]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-3">
                        <span
                          className="
                            h-5
                            w-5

                            animate-spin

                            rounded-full

                            border-2
                            border-white/40
                            border-t-white
                          "
                        />

                        Menyimpan...
                      </span>
                    ) : mode === "create" ? (
                      "Simpan Undangan"
                    ) : (
                      "Update Undangan"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
