import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generateInvitationPdf(
  element: HTMLElement,
  fileName: string
) {

  const canvas =
    await html2canvas(
      element,
      {
        scale: 2,
        backgroundColor: "#ffffff",
      }
    );

  const image =
    canvas.toDataURL(
      "image/png"
    );

  const pdf =
    new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

  const pdfWidth =
    pdf.internal.pageSize.getWidth();

  const ratio =
    canvas.height /
    canvas.width;

  const pdfHeight =
    pdfWidth *
    ratio;

  pdf.addImage(

    image,

    "PNG",

    0,

    0,

    pdfWidth,

    pdfHeight

  );

  pdf.save(
    `${fileName}.pdf`
  );

}