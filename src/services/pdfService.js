import PDFDocument from "pdfkit";
import fs from "fs-extra";

export async function generatePDF(data, filePath) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ size: "A4" });

    doc.pipe(fs.createWriteStream(filePath));

    // ===== LEFT COLOR BAR =====
    doc.rect(0, 0, 150, 842).fill("#1a237e");

    // ===== PROFILE NAME =====
    doc.fillColor("#ffffff")
      .fontSize(24)
      .text(data.fullName, 20, 40, { width: 120 });

    doc.fontSize(14)
      .text(data.position, 20, 80, { width: 120 });

    // ===== RIGHT CONTENT =====
    doc.fillColor("#000").fontSize(20).text("Contact", 180, 40);
    doc.fontSize(12)
      .text(`Email: ${data.email}`, 180, 70)
      .text(`Phone: ${data.phone}`, 180, 90);

    doc.moveDown().fontSize(20).text("Skills", 180, 140);
    doc.fontSize(12).text(data.skills, 180, 170);

    doc.moveDown().fontSize(20).text("Experience", 180, 240);
    doc.fontSize(12).text(data.experience, 180, 270);

    doc.moveDown().fontSize(20).text("Education", 180, 360);
    doc.fontSize(12).text(data.education, 180, 390);

    doc.moveDown().fontSize(20).text("Certificates", 180, 480);
    doc.fontSize(12).text(data.certificates, 180, 510);

    doc.moveDown().fontSize(20).text("Languages", 180, 600);
    doc.fontSize(12).text(data.languages, 180, 630);

    doc.moveDown().fontSize(20).text("Additional", 180, 700);
    doc.fontSize(12).text(data.additional, 180, 730);

    doc.end();

    resolve();
  });
}
