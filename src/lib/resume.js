import { jsPDF } from "jspdf";

/**
 * Builds a premium multi-page A4 resume PDF from site content and triggers
 * a download. Drawn with vector primitives and auto-paginates when a section
 * would overflow the page.
 */
export function downloadResume(content) {
  const { developer, experience, skills, projects, certificates, contact } = content;
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const W = 595;
  const H = 842;
  const M = 48;
  const lime = [168, 204, 59];
  const ink = [10, 10, 10];
  const muted = [120, 120, 120];
  let y = 0;

  const ensure = (h) => {
    if (y + h > H - 56) {
      doc.addPage();
      y = M;
    }
  };

  // ===== Header band =====
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, W, 124, "F");
  doc.setFillColor(...lime);
  doc.rect(0, 124, W, 4, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text(developer?.name || "Arian Ahamed Ayan", M, 50);

  doc.setTextColor(...lime);
  doc.setFontSize(11);
  doc.text((developer?.role || "Creative Developer").toUpperCase(), M, 72);

  doc.setTextColor(200, 200, 200);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const contactBits = [contact?.email, contact?.phone, developer?.location].filter(Boolean);
  if (contactBits.length) doc.text(contactBits.join("    ·    "), M, 96);

  const socialLabels = (contact?.socials || []).filter((s) => s.url).map((s) => s.label).join("  ·  ");
  if (socialLabels) doc.text(socialLabels, W - M, 96, { align: "right" });

  y = 156;

  const sectionTitle = (title) => {
    ensure(44);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...ink);
    doc.text(title.toUpperCase(), M, y);
    doc.setDrawColor(...lime);
    doc.setLineWidth(1.5);
    doc.line(M, y + 5, M + 32, y + 5);
    y += 24;
  };

  const body = (text, size = 9.5, color = [60, 60, 60]) => {
    if (!text) return;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.splitTextToSize(text, W - M * 2).forEach((ln) => {
      ensure(14);
      doc.text(ln, M, y);
      y += 13;
    });
  };

  // ===== Profile =====
  if (developer?.bio) {
    sectionTitle("Profile");
    body(developer.bio);
    y += 10;
  }

  // ===== Experience =====
  if (experience?.length) {
    sectionTitle("Experience");
    experience.forEach((exp) => {
      ensure(64);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...ink);
      doc.text(exp.company, M, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...muted);
      doc.text(exp.period, W - M, y, { align: "right" });
      y += 15;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(...lime);
      doc.text(exp.role, M, y);
      y += 14;
      body(exp.description);
      (exp.achievements || []).forEach((a) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(70, 70, 70);
        const lines = doc.splitTextToSize("•  " + a, W - M * 2 - 14);
        lines.forEach((ln, idx) => {
          ensure(13);
          doc.text(ln, M + 14, y);
          y += 13;
          void idx;
        });
      });
      y += 12;
    });
  }

  // ===== Skills =====
  if (skills?.length) {
    sectionTitle("Skills");
    const byCat = {};
    skills.forEach((s) => {
      (byCat[s.category] = byCat[s.category] || []).push(`${s.name} (${s.level}%)`);
    });
    Object.entries(byCat).forEach(([cat, names]) => {
      ensure(16);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(...ink);
      doc.text(cat, M, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(60, 60, 60);
      const lines = doc.splitTextToSize(names.join("   ·   "), W - M * 2 - 88);
      lines.forEach((ln, i) => {
        ensure(14);
        doc.text(ln, M + 88, y + (i > 0 ? 13 * i : 0));
      });
      y += 13 * (lines.length || 1) + 4;
    });
    y += 8;
  }

  // ===== Selected Projects =====
  if (projects?.length) {
    sectionTitle("Selected Projects");
    projects.slice(0, 6).forEach((p) => {
      ensure(30);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...ink);
      doc.text(p.title, M, y);
      if (p.year) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(...muted);
        doc.text(String(p.year), W - M, y, { align: "right" });
      }
      y += 12;
      body(p.description, 8.5);
      if (p.tech?.length) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...lime);
        const tlines = doc.splitTextToSize(p.tech.join("  ·  "), W - M * 2);
        tlines.forEach((ln) => {
          ensure(12);
          doc.text(ln, M, y);
          y += 11;
        });
      }
      y += 8;
    });
  }

  // ===== Certifications =====
  if (certificates?.length) {
    sectionTitle("Certifications");
    certificates.forEach((c) => {
      ensure(15);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(...ink);
      doc.text(c.name, M, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...muted);
      doc.text(`${c.issuer} · ${c.year}`, W - M, y, { align: "right" });
      y += 14;
    });
    y += 6;
  }

  // ===== Footer on every page =====
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...lime);
    doc.setLineWidth(1);
    doc.line(M, H - 38, W - M, H - 38);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...muted);
    doc.text("DEV//AYAN — CREATIVE DEVELOPER", M, H - 24);
    doc.text(`${i} / ${pages}`, W - M, H - 24, { align: "right" });
  }

  doc.save(`${(developer?.name || "Arian Ahamed Ayan").replace(/\s+/g, "-")}_Resume.pdf`);
}