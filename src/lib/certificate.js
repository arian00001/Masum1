import { jsPDF } from "jspdf";

/**
 * Generates a premium vector PDF certificate for an earned certification
 * and triggers a browser download. Drawn entirely with jsPDF primitives so
 * it stays crisp at any size.
 */
export function downloadCertificate(c, developer) {
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  const W = 842;
  const H = 595;
  const cx = W / 2;
  const lime = [168, 204, 59];
  const ink = [10, 10, 10];
  const muted = [120, 120, 120];

  // Background
  doc.setFillColor(247, 248, 249);
  doc.rect(0, 0, W, H, "F");

  // Outer accent border
  doc.setDrawColor(...lime);
  doc.setLineWidth(3);
  doc.rect(24, 24, W - 48, H - 48);
  // Inner ink border
  doc.setDrawColor(...ink);
  doc.setLineWidth(1);
  doc.rect(36, 36, W - 72, H - 72);

  // Corner flourishes
  doc.setDrawColor(...lime);
  doc.setLineWidth(2);
  const c1 = 50, c2 = 90;
  [
    [c1, c1], [W - c1, c1], [c1, H - c1], [W - c1, H - c1],
  ].forEach(([x, y]) => {
    const dx = x > cx ? -c2 : c2;
    const dy = y > H / 2 ? -c2 : c2;
    doc.line(x, y, x + dx, y);
    doc.line(x, y, x, y + dy);
  });

  // Eyebrow
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...lime);
  doc.text("• CERTIFICATE OF ACHIEVEMENT •", cx, 112, { align: "center" });

  // "This is to certify that"
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(...muted);
  doc.text("This is proudly presented to", cx, 158, { align: "center" });

  // Recipient name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(36);
  doc.setTextColor(...ink);
  doc.text(developer?.name || "Arian Ahamed Ayan", cx, 208, { align: "center" });

  // Underline accent
  doc.setDrawColor(...lime);
  doc.setLineWidth(2);
  doc.line(cx - 130, 222, cx + 130, 222);

  // "has successfully earned"
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(90, 90, 90);
  doc.text("for successfully completing the certification", cx, 256, { align: "center" });

  // Certificate name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...ink);
  doc.text(c.name, cx, 290, { align: "center" });

  // Issuer · year
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(...muted);
  doc.text(`Issued by ${c.issuer}  ·  ${c.year}`, cx, 314, { align: "center" });

  // Verification seal
  doc.setDrawColor(...lime);
  doc.setLineWidth(2);
  doc.circle(cx, 408, 36);
  doc.setDrawColor(...ink);
  doc.setLineWidth(0.5);
  doc.circle(cx, 408, 32);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...lime);
  doc.text("VERIFIED", cx, 404, { align: "center" });
  doc.setFontSize(7);
  doc.setTextColor(...ink);
  const certId = `${String(c.name).replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase()}-${c.year}`;
  doc.text(`ID: ${certId}`, cx, 420, { align: "center" });

  // Issuing authority signature line (bottom-left)
  doc.setDrawColor(...ink);
  doc.setLineWidth(1);
  doc.line(96, 506, 256, 506);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...ink);
  doc.text(c.issuer, 176, 500, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  doc.text("Issuing Authority", 176, 522, { align: "center" });

  // Date line (bottom-right)
  doc.setDrawColor(...ink);
  doc.setLineWidth(1);
  doc.line(W - 256, 506, W - 96, 506);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...ink);
  doc.text(new Date().toLocaleDateString(), W - 176, 500, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  doc.text("Date", W - 176, 522, { align: "center" });

  // Footer brand
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  doc.text("DEV//AYAN — CREATIVE DEVELOPER", cx, 548, { align: "center" });

  doc.save(`${String(c.name).replace(/\s+/g, "_")}_certificate.pdf`);
}