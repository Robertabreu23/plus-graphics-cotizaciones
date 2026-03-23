// ════════════════════════════════════════════
//  PDF — Abre ventana nueva y dispara window.print()
// ════════════════════════════════════════════

export function downloadPDF(fullHTML) {
  const blob = new Blob([fullHTML], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");

  if (!win) {
    URL.revokeObjectURL(url);
    alert("Permite las ventanas emergentes para descargar el PDF.");
    return false;
  }

  win.onload = () => {
    setTimeout(() => {
      win.focus();
      win.print();
      URL.revokeObjectURL(url);
    }, 600);
  };

  return true;
}
