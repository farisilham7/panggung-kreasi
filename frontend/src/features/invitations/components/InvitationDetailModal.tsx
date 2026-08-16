// ===============================
// InvitationDetailModal.tsx
// Part 1
// ===============================

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  Printer,
  X,
} from "lucide-react";
import {
useRef
} from "react";
import toast from "react-hot-toast";

import Button from "../../../components/ui/Button";

import InvitationCard from "./InvitationCard";

import type { Invitation } from "../types/invitation.types";

import {
generateInvitationPdf
}
from
"../services/generateInvitationPdf";

interface InvitationDetailModalProps {
  open: boolean;
  invitation: Invitation | null;
  onClose: () => void;
  onDownload?: (
    invitation: Invitation
  ) => void;
  onPrint?: (
    invitation: Invitation
  ) => void;
}

export default function InvitationDetailModal({
  open,
  invitation,
  onClose,
  onDownload,
  onPrint,
}: InvitationDetailModalProps) {

  useEffect(() => {

    if (!open) {
      return;
    }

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

  }, [
    open,
    onClose,
  ]);

  const cardRef =
    useRef<HTMLDivElement>(null);

  if (!invitation) {

    return null;

  }

  const handlePrint = () => {

  onPrint?.(invitation);

  const printContents =
    document.getElementById(
      "invitation-card"
    )?.outerHTML;

  if (!printContents) {

    toast.error(
      "Kartu undangan tidak ditemukan."
    );

    return;

  }

  const printWindow =
    window.open(
      "",
      "_blank",
      "width=900,height=700"
    );

  if (!printWindow) {

    toast.error(
      "Gagal membuka jendela cetak."
    );

    return;

  }

  printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>

<title>${invitation.token}</title>

<style>

body{

margin:0;

padding:32px;

background:#f5f5f5;

display:flex;

justify-content:center;

font-family:Arial,sans-serif;

}

</style>

</head>

<body>

${printContents}

<script>

window.onload=function(){

window.print();

window.onafterprint=function(){

window.close();

}

}

</script>

</body>

</html>

`);

  printWindow.document.close();

};

  const handleDownload =
async()=>{

if(
!cardRef.current
){

return;

}

await generateInvitationPdf(

cardRef.current,

invitation.token

);

toast.success(

"PDF berhasil diunduh."

);

onDownload?.(
invitation
);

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
              duration: .2,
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
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: .96,
              y: 20,
            }}
            transition={{
              duration: .25,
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
                max-w-6xl
                max-h-[92vh]
                flex-col

                overflow-hidden

                rounded-3xl
                bg-white

                shadow-2xl
              "
            >
            {/* ===========================
                  Header
              ============================ */}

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

                  <h2
                    className="
                      text-3xl
                      font-bold
                      text-primary
                    "
                  >
                    Detail Undangan
                  </h2>

                  <p
                    className="
                      mt-2
                      text-text-secondary
                    "
                  >
                    Preview kartu undangan yang
                    akan diberikan kepada wali.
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

              {/* ===========================
                  Body
              ============================ */}

              <div
                className="
                  flex-1

                  overflow-y-auto

                  bg-secondary/20

                  px-10
                  py-10
                "
              >

                <div
                  className="
                    mx-auto
                    w-full
                    max-w-3xl
                  "
                >

                  <InvitationCard

ref={cardRef}

invitation={invitation}

/>

                </div>

              </div>

              {/* ===========================
                  Footer
              ============================ */}

              <div
  className="
    flex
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
    variant="outline"
    onClick={onClose}
  >
    Tutup
  </Button>

  <Button
    variant="secondary"
    onClick={handleDownload}
  >
    <Download size={18} />

    Download QR
  </Button>

  <Button
    onClick={handlePrint}
  >
    <Printer size={18} />

    Cetak
  </Button>

</div>
            </div>

          </motion.div>

        </>

      )}

    </AnimatePresence>
  );
}