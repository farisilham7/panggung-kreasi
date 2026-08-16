import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import Button from "../../../components/ui/Button";

import useGuardianForm, {
  type GuardianFormData,
} from "../hooks/useGuardianForm";

import type { Guardian } from "../types/guardian.types";

interface GuardianModalProps {
  open: boolean;
  mode: "create" | "edit";
  guardian: Guardian | null;
  onClose: () => void;
  onSubmit: (data: GuardianFormData) => void;
}

export default function GuardianModal({
  open,
  mode,
  guardian,
  onClose,
  onSubmit,
}: GuardianModalProps) {
  const {
    form,
    errors,
    isSubmitting,
    setField,
    submit,
  } = useGuardianForm(guardian, open);

  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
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
                      ? "Tambah Data Wali"
                      : "Edit Data Wali"}
                  </h2>

                  <p className="mt-2 text-text-secondary">
                    Lengkapi informasi di bawah ini.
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
                <div
className="
flex-1
min-h-0
overflow-y-auto
px-8
py-8
space-y-8
"
>
                  {/* Form Fields */}

                                    {/* Nama Wali */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Nama Wali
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
                      placeholder="Masukkan nama wali"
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
                          className="mt-2 text-sm font-medium text-red-500"
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Alamat */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Alamat
                    </label>

                    <textarea
                      value={form.address}
                      onChange={(e) =>
                        setField(
                          "address",
                          e.target.value
                        )
                      }
                      rows={3}
                      placeholder="Masukkan alamat wali"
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
                          errors.address
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    />

                    <AnimatePresence>
                      {errors.address && (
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
                          className="mt-2 text-sm font-medium text-red-500"
                        >
                          {errors.address}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Nomor HP */}

                  <div>
                    <label className="mb-2 block font-semibold text-primary">
                      Nomor HP
                    </label>

                    <input
                      value={form.phone}
                      onChange={(e) =>
                        setField(
                          "phone",
                          e.target.value
                        )
                      }
                      placeholder="08xxxxxxxxxx"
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
                          errors.phone
                            ? "border-red-500 ring-4 ring-red-100"
                            : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
                        }
                      `}
                    />

                    <AnimatePresence>
                      {errors.phone && (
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
                          className="mt-2 text-sm font-medium text-red-500"
                        >
                          {errors.phone}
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