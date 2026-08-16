import { useEffect, useState } from "react";
import { QrCode } from "lucide-react";

import { useBarcodeScanner } from "../hooks";
import { useInvitationLookup } from "../../invitations/hooks";

import {
  InvitationPreviewCard,
  InvitationConfirmationCard,
} from "../../invitations/components";
import {
  registerAttendance,
} from "../../attendance";


import ScannerViewport from "../components/ScannerViewport";
import ScannerSourceSelector from "../components/ScannerSourceSelector";
import ScannerStatus from "../components/ScannerStatus";
import ScannerActionBar from "../components/ScannerActionBar";

export default function ScannerPage() {
  /* ==========================================
   * Scanner
   * ========================================== */

  const {
    source,
    setSource,

    cameraDevices,
    deviceId,
    selectDevice,
    loadingDevices,
    deviceError,

    status,

    active,

    error,

    lastResult,

    start,

    stop,

    submitManualScan,
  } = useBarcodeScanner();

  /* ==========================================
 * Confirmation State
 * ========================================== */

const [
  confirming,
  setConfirming,
] = useState(false);

const [
  confirmed,
  setConfirmed,
] = useState(false);

const [note, setNote] = useState("");

  /* ==========================================
   * Invitation Lookup
   * ========================================== */

  const {

  invitation,

  loading: invitationLoading,

  error: invitationError,

  lookup,

  refresh,

} = useInvitationLookup();

  /* ==========================================
   * Lookup Invitation
   * ========================================== */

  useEffect(() => {
    if (!lastResult) return;

    lookup(lastResult);
  }, [
    lastResult,
    lookup,
  ]);

 /* ==========================================
 * Confirmation
 * ========================================== */

const handleConfirm =
  async () => {

    if (!invitation) return;

    try {

      setConfirming(true);

      await registerAttendance({
  barcode: invitation.barcode,
  note: note.trim() || undefined,
});

await refresh();

/* ==========================================
 * Notify Dashboard
 * ========================================== */

window.dispatchEvent(
  new Event("dashboard-refresh")
);

setConfirmed(true);
setNote("");

    } catch (error) {

      console.error(error);

      alert(
        "Registrasi gagal."
      );

    } finally {

      setConfirming(false);

    }

  };

const handleCancel = () => {
  setConfirmed(false);
  setConfirming(false);
  setNote("");
};

  return (
    <div className="space-y-8">

      {/* ==========================
          Header
      ========================== */}

      <div>

        <div
          className="
            inline-flex
            items-center
            gap-3

            rounded-full

            bg-primary/10

            px-4
            py-2
          "
        >
          <QrCode
            size={18}
            className="text-primary"
          />

          <span
            className="
              text-sm
              font-semibold
              text-primary
            "
          >
            Scanner Registrasi
          </span>

        </div>

        <h1
          className="
            mt-5

            text-5xl
            font-bold

            text-primary
          "
        >
          Scanner Barcode
        </h1>

        <p
          className="
            mt-3

            max-w-2xl

            leading-8

            text-text-secondary
          "
        >
          Gunakan scanner untuk melakukan
          registrasi kehadiran wali murid
          berdasarkan barcode undangan.
        </p>

      </div>

      {/* ==========================
          Layout
      ========================== */}

      <div
        className="
          grid
          gap-8

          xl:grid-cols-[340px_1fr]
        "
      >

        {/* Sidebar */}

        <aside className="space-y-6">

          <ScannerSourceSelector
            source={source}
            onChange={setSource}
            cameraDevices={cameraDevices}
            selectedDeviceId={deviceId}
            onSelectDevice={selectDevice}
            loadingDevices={loadingDevices}
            deviceError={deviceError}
          />

          <ScannerStatus
            status={status}
          />

          <ScannerActionBar
            scanning={active}
            onStart={start}
            onStop={stop}
          />

        </aside>

        {/* Scanner */}

        <section>

          <ScannerViewport
            source={source}
            active={active}
            onManualSubmit={submitManualScan}
          />

          {/* ==========================
              Scanner Feedback
          ========================== */}

          {error && (
            <div
              className="
                mt-6

                rounded-2xl

                border
                border-red-200

                bg-red-50

                p-5
              "
            >
              <p
                className="
                  font-semibold

                  text-red-700
                "
              >
                Barcode Tidak Valid
              </p>

              <p
                className="
                  mt-2

                  text-sm

                  text-red-600
                "
              >
                {error}
              </p>
            </div>
          )}

          {!error && lastResult && (
            <div
              className="
                mt-6

                rounded-2xl

                border
                border-green-200

                bg-green-50

                p-5
              "
            >
              <p
                className="
                  font-semibold

                  text-green-700
                "
              >
                Barcode Valid
              </p>

              <p
                className="
                  mt-2

                  font-mono

                  text-lg

                  font-bold
                "
              >
                {lastResult}
              </p>
            </div>
          )}

          {/* ==========================
              Invitation Loading
          ========================== */}

          {invitationLoading && (
            <div
              className="
                mt-6

                rounded-2xl

                border
                border-border

                bg-white

                p-5

                text-center

                text-text-secondary
              "
            >
              Mencari data undangan...
            </div>
          )}

          {/* ==========================
              Invitation Error
          ========================== */}

          {invitationError && (
            <div
              className="
                mt-6

                rounded-2xl

                border
                border-red-200

                bg-red-50

                p-5
              "
            >
              <p
                className="
                  font-semibold

                  text-red-700
                "
              >
                {invitationError}
              </p>
            </div>
          )}

          {/* ==========================
              Invitation Preview
          ========================== */}

          {invitation && !confirmed && (
  <>
    <InvitationPreviewCard
      invitation={invitation}
    />

    <InvitationConfirmationCard
    loading={confirming}
    note={note}
    onNoteChange={setNote}
    onConfirm={handleConfirm}
    onCancel={handleCancel}
/>
  </>
)}
{confirmed && (

<div
className="
mt-6

rounded-2xl

border
border-green-200

bg-green-50

p-6
"
>

<p
className="
font-semibold

text-green-700
"
>

Registrasi berhasil dikonfirmasi.

</p>

<p
className="
mt-2

text-sm

text-green-600
"
>

Data siap dikirim ke server.

</p>

</div>

)}
        </section>

      </div>

    </div>
  );
}