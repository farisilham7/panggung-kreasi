import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import Button from "../../../components/ui/Button";

import useStudentForm, {
  type StudentFormData,
} from "../hooks/useStudentForm";

import { getGuardianOptions, type GuardianOption } from "../../../api/guardians.api";

import type { Student } from "../types/student.types";

interface StudentModalProps {
  open: boolean;
  mode: "create" | "edit";
  student: Student | null;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => void;
}

export default function StudentModal({
  open,
  mode,
  student,
  onClose,
  onSubmit,
}: StudentModalProps) {
  const {
    form,
    errors,
    isSubmitting,
    setField,
    submit,
  } = useStudentForm(student, open);

  const nameRef = useRef<HTMLInputElement>(null);

  const [guardianOptions, setGuardianOptions] = useState<GuardianOption[]>([]);

  useEffect(() => {
    if (!open) return;

    getGuardianOptions()
      .then(setGuardianOptions)
      .catch(() => setGuardianOptions([]));
  }, [open]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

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

    const timer = setTimeout(() => {
      nameRef.current?.focus();
    }, 200);

    return () => {
      clearTimeout(timer);

      document.body.style.overflow = "auto";

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open, onClose]);

  const handleSubmit = async () => {
    const success = await submit((data) => {
      onSubmit(data);
    });

    if (!success) {
      nameRef.current?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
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
                      ? "Tambah Data Siswa"
                      : "Edit Data Siswa"}
                  </h2>

                  <p className="mt-2 text-text-secondary">
                    Lengkapi informasi siswa
                    di bawah ini.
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

                    space-y-8

                    overflow-y-auto

                    px-8
                    py-8
                  "
                >
                  {/* Nama Siswa */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Nama Siswa
                    </label>

                    <input
                      ref={nameRef}
                      value={form.name}
                      onChange={(e) =>
                        setField(
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Masukkan nama siswa"
                      className={`
                        w-full

                        rounded-2xl

                        border

                        px-5
                        py-3

                        outline-none

                        transition-all
                        duration-300

                        ${
                          errors.name
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    />

                    <AnimatePresence>
                      {errors.name && (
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
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* NIS */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      NIS
                    </label>

                    <input
                      value={form.nis}
                      onChange={(e) =>
                        setField(
                          "nis",
                          e.target.value
                        )
                      }
                      placeholder="Masukkan NIS"
                      className={`
                        w-full

                        rounded-2xl

                        border

                        px-5
                        py-3

                        outline-none

                        transition-all
                        duration-300

                        ${
                          errors.nis
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    />

                    <AnimatePresence>
                      {errors.nis && (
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
                          {errors.nis}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                                    {/* Kelas */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Kelas
                    </label>

                    <input
                      value={form.className}
                      onChange={(e) =>
                        setField(
                          "className",
                          e.target.value
                        )
                      }
                      placeholder="Contoh: X IPA 1"
                      className={`
                        w-full

                        rounded-2xl

                        border

                        px-5
                        py-3

                        outline-none

                        transition-all
                        duration-300

                        ${
                          errors.className
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    />

                    <AnimatePresence>
                      {errors.className && (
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
                          {errors.className}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Wali */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Wali
                    </label>

                    <select
                      value={form.guardianId}
                      onChange={(e) =>
                        setField("guardianId", e.target.value)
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
                          errors.guardianId
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    >
                      <option value="">
                        -- Pilih wali --
                      </option>

                      {guardianOptions.map((guardian) => (
                        <option key={guardian.id} value={guardian.id}>
                          {guardian.name}
                        </option>
                      ))}
                    </select>

                    <p className="mt-2 text-xs text-text-secondary">
                      Wali belum terdaftar? Tambahkan dulu lewat halaman{" "}
                      <span className="font-semibold">Data Wali</span>.
                    </p>

                    <AnimatePresence>
                      {errors.guardianId && (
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
                          {errors.guardianId}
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
                      "Simpan Data"
                    ) : (
                      "Update Data"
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