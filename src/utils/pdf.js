// ════════════════════════════════════════════
//  PDF — Generación usando html2pdf.js
// ════════════════════════════════════════════

export async function downloadPDF(q, renderQuoteHTML) {
  // html2pdf se carga globalmente via CDN en index.html
  const html2pdf = window.html2pdf;
  if (!html2pdf) {
    console.error("html2pdf no está cargado");
    return false;
  }

  const wrap = document.createElement("div");
  wrap.style.cssText =
    "position:fixed;left:-9999px;top:0;width:820px;background:#08090D;padding:10px";
  wrap.innerHTML = renderQuoteHTML;
  wrap.querySelectorAll(".no-print").forEach((el) => el.remove());
  document.body.appendChild(wrap);

  const opts = {
    margin: [8, 8, 8, 8],
    filename: `Cotizacion-${q.id || "borrador"}-${(q.client?.name || "cliente").replace(/\s+/g, "_")}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: "#08090D" },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
  };

  try {
    await html2pdf().set(opts).from(wrap).save();
    document.body.removeChild(wrap);
    return true;
  } catch (e) {
    console.error(e);
    document.body.removeChild(wrap);
    return false;
  }
}
