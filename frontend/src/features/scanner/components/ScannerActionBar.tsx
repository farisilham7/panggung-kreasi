import { Camera, Square } from "lucide-react";

import Button from "../../../components/ui/Button";

interface ScannerActionBarProps {
  scanning: boolean;

  onStart: () => void;

  onStop: () => void;
}

export default function ScannerActionBar({
  scanning,
  onStart,
  onStop,
}: ScannerActionBarProps) {
  return (
    <div
      className="
        rounded-3xl

        border
        border-border

        bg-white

        p-6

        shadow-sm
      "
    >
      {scanning ? (
        <Button
          variant="danger"
          className="w-full"
          onClick={onStop}
        >
          <Square size={18} />

          Hentikan Scanner
        </Button>
      ) : (
        <Button
          className="w-full"
          onClick={onStart}
        >
          <Camera size={18} />

          Mulai Scan
        </Button>
      )}
    </div>
  );
}