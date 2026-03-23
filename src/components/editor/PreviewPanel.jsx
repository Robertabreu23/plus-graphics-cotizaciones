import React from "react";
import Logo from "../common/Logo";
import QuoteDocument from "./QuoteDocument";

export default function PreviewPanel({ quote, onPDF, onShare, onOpenServicePopup }) {
  return (
    <div id="preview-panel">
      <div id="preview-toolbar">
        <span className="toolbar-lbl">Vista previa</span>
        <div style={{ display: "flex", gap: 8 }} className="no-print">
          <button className="btn btn-ghost btn-sm" onClick={onPDF}>
            ⬇ PDF
          </button>
          <button className="btn btn-blue btn-sm" onClick={onShare}>
            🔗 Copiar link
          </button>
        </div>
      </div>
      <div id="preview-scroll">
        {quote ? (
          <QuoteDocument quote={quote} onOpenServicePopup={onOpenServicePopup} />
        ) : (
          <div id="preview-empty">
            <div className="empty-icon">
              <Logo size={26} />
            </div>
            <p>
              Llena el formulario y presiona
              <br />
              <strong>✦ Generar cotización</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
