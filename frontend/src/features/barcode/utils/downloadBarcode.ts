import {
  getBarcodeFilename,
} from "./barcode";

export const downloadBarcode = (
  barcodeElement: HTMLElement,
  token: string,
  options?: {
    onSuccess?: () => void;
    onError?: () => void;
  }
) => {
  try {
    const svg =
      barcodeElement.querySelector("svg");

    if (!svg) {
      options?.onError?.();
      return;
    }

    const serializer =
      new XMLSerializer();

    const source =
      serializer.serializeToString(svg);

    const svgBlob = new Blob(
      [source],
      {
        type:
          "image/svg+xml;charset=utf-8",
      }
    );

    const url =
      URL.createObjectURL(svgBlob);

    const image = new Image();

    image.onload = () => {
      const canvas =
        document.createElement(
          "canvas"
        );

      const ctx =
        canvas.getContext("2d");

      if (!ctx) {
        options?.onError?.();
        return;
      }

      canvas.width =
        image.width;

      canvas.height =
        image.height;

      ctx.fillStyle =
        "#FFFFFF";

      ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      ctx.drawImage(
        image,
        0,
        0
      );

      canvas.toBlob((blob) => {
        if (!blob) {
          options?.onError?.();
          return;
        }

        const link =
          document.createElement(
            "a"
          );

        link.href =
          URL.createObjectURL(blob);

        link.download =
          getBarcodeFilename(token);

        link.click();

        URL.revokeObjectURL(
          link.href
        );

        URL.revokeObjectURL(
          url
        );

        options?.onSuccess?.();
      });
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);

      options?.onError?.();
    };

    image.src = url;
  } catch {
    options?.onError?.();
  }
};