import Barcode from "react-barcode";

import {
  BARCODE_OPTIONS,
} from "../utils/barcode";

interface BarcodeCardProps {
  token: string;
}

export default function BarcodeCard({
  token,
}: BarcodeCardProps) {
  return (
    <div
      className="
        flex
        flex-col
        items-center

        rounded-3xl

        border
        border-border

        bg-white

        p-8

        shadow-sm
      "
    >
      <Barcode
        value={token}
        {...BARCODE_OPTIONS}
      />

      <p
        className="
          mt-5

          font-mono
          text-lg
          font-bold

          tracking-wider

          text-primary
        "
      >
        {token}
      </p>
    </div>
  );
}