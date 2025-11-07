import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadClientPDF(el) {
  // scale>1 => sharper result
  const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
  const img = canvas.toDataURL("image/jpeg", 0.98);
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = 210;
  const imgHeight = (canvas.height * pageWidth) / canvas.width;
  pdf.addImage(img, "JPEG", 0, 0, pageWidth, imgHeight);
  pdf.save("Resume.pdf");
}

// src/pdf.js (client)
export async function downloadServerPDF(resume) {
  const r = await fetch("http://localhost:3001/pdf", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(resume),
  });
  if (!r.ok) throw new Error("PDF generation failed");
  const blob = await r.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "Resume.pdf"; a.click();
  URL.revokeObjectURL(url);
}

