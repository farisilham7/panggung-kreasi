import jsPDF from "jspdf";

import type { Invitation } from "../../invitations/types/invitation.types";
import { formatDateTime } from "../../../utils/formatDate";

interface ReportStats {
  totalInvitation: number;
  present: number;
  waiting: number;
  percentage: number;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================
 * Export ke CSV (bisa langsung dibuka di Excel)
 * ========================================== */

export function exportInvitationsToCsv(invitations: Invitation[]) {
  const headers = ["Nama Wali", "Nama Murid", "Waktu Registrasi", "Catatan", "Status"];

  const rows = invitations.map((item) => [
    item.guardianName,
    item.studentName,
    formatDateTime(item.registeredAt),
    item.note || "",
    item.attendance,
  ]);

  const escapeCsv = (value: string) => `"${String(value).replace(/"/g, '""')}"`;

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\r\n");

  // \uFEFF (BOM) supaya Excel baca karakter Indonesia dengan benar
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `laporan-kehadiran-${Date.now()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ==========================================
 * Export ke PDF
 * ========================================== */

export function exportInvitationsToPdf(
  invitations: Invitation[],
  stats: ReportStats
) {
  const doc = new jsPDF();
  const marginX = 14;
  let y = 18;

  doc.setFontSize(16);
  doc.text("Laporan Kehadiran - Panggung Kreasi", marginX, y);
  y += 8;

  doc.setFontSize(10);
  doc.text(
    `Total Undangan: ${stats.totalInvitation}   Hadir: ${stats.present}   Belum Hadir: ${stats.waiting}   Persentase: ${stats.percentage}%`,
    marginX,
    y
  );
  y += 10;

  const headers = ["Nama Wali", "Nama Murid", "Waktu Registrasi", "Status"];
  const colWidths = [45, 45, 55, 30];

  const drawHeader = () => {
    doc.setFont("helvetica", "bold");
    let x = marginX;
    headers.forEach((h, i) => {
      doc.text(h, x, y);
      x += colWidths[i];
    });
    y += 3;
    doc.line(
      marginX,
      y,
      marginX + colWidths.reduce((a, b) => a + b, 0),
      y
    );
    y += 6;
    doc.setFont("helvetica", "normal");
  };

  drawHeader();

  invitations.forEach((item) => {
    if (y > 280) {
      doc.addPage();
      y = 18;
      drawHeader();
    }

    let x = marginX;
    const row = [
      item.guardianName,
      item.studentName,
      formatDateTime(item.registeredAt),
      item.attendance,
    ];

    row.forEach((cell, i) => {
      doc.text(String(cell ?? "-").slice(0, 30), x, y);
      x += colWidths[i];
    });

    y += 7;
  });

  doc.save(`laporan-kehadiran-${Date.now()}.pdf`);
}

/* ==========================================
 * Cetak (Print) langsung dari browser
 * ========================================== */

export function printInvitationReport(
  invitations: Invitation[],
  stats: ReportStats
) {
  const printWindow = window.open("", "_blank", "width=1000,height=700");

  if (!printWindow) {
    return;
  }

  const rows = invitations
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.guardianName)}</td>
          <td>${escapeHtml(item.studentName)}</td>
          <td>${escapeHtml(formatDateTime(item.registeredAt))}</td>
          <td>${escapeHtml(item.attendance)}</td>
        </tr>
      `
    )
    .join("");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Laporan Kehadiran - Panggung Kreasi</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 32px; color: #1F2937; }
        h1 { font-size: 20px; margin-bottom: 4px; }
        p.summary { color: #4B5563; margin-top: 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { border: 1px solid #D1D5DB; padding: 8px 12px; text-align: left; font-size: 13px; }
        th { background: #F3F4F6; }
      </style>
    </head>
    <body>
      <h1>Laporan Kehadiran - Panggung Kreasi</h1>
      <p class="summary">
        Total Undangan: ${stats.totalInvitation} &nbsp;|&nbsp;
        Hadir: ${stats.present} &nbsp;|&nbsp;
        Belum Hadir: ${stats.waiting} &nbsp;|&nbsp;
        Persentase: ${stats.percentage}%
      </p>
      <table>
        <thead>
          <tr>
            <th>Nama Wali</th>
            <th>Nama Murid</th>
            <th>Waktu Registrasi</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <script>
        window.onload = function () {
          window.print();
          window.onafterprint = function () {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `);

  printWindow.document.close();
}
