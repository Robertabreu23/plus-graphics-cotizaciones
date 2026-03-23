import React, { useState, useCallback } from "react";
import Topbar from "../layout/Topbar";
import ClientSection from "./ClientSection";
import ServicesSection from "./ServicesSection";
import NotesSection from "./NotesSection";
import PaymentSection from "./PaymentSection";
import PreviewPanel from "./PreviewPanel";
import ServicePopup from "../popups/ServicePopup";
import { useToast } from "../common/Toast";
import { useServices } from "../../hooks/useServices";
import { CONFIG } from "../../utils/config";
import { today, addDays, calcQuote } from "../../utils/helpers";
import { generateQuoteId } from "../../utils/storage";
import { generateShareableLink } from "../../utils/url";
import { renderQuoteHTML } from "../../utils/renderQuoteHTML";
import { downloadPDF } from "../../utils/pdf";

const emptyClient = { name: "", company: "", email: "", phone: "" };

export default function EditorView() {
  const showToast = useToast();
  const { activeServices } = useServices();

  // Form state
  const [client, setClient] = useState({ ...emptyClient });
  const [validUntil, setValidUntil] = useState(
    addDays(today(), CONFIG.DEFAULT_VALIDITY_DAYS)
  );
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState("0");
  const [payMethod, setPayMethod] = useState("100");
  const [customPaypalLink, setCustomPaypalLink] = useState("");

  // Quote state
  const [currentQuote, setCurrentQuote] = useState(null);
  const [quoteId, setQuoteId] = useState(null);

  // Popup state
  const [popupServiceId, setPopupServiceId] = useState(null);

  // ── Add / Remove items ──
  const handleAddItem = useCallback((item) => {
    setItems((prev) => [...prev, item]);
  }, []);

  const handleRemoveItem = useCallback((index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // ── Build quote object ──
  const buildQuote = useCallback(
    (id) => {
      const disc = +discount || 0;
      const calc = calcQuote(items, disc, payMethod);
      return {
        id,
        date: today(),
        validUntil: validUntil || addDays(today(), CONFIG.DEFAULT_VALIDITY_DAYS),
        client: { ...client },
        items: [...items],
        discountPercent: disc,
        paymentMethod: payMethod,
        ...calc,
        customPaypalLink,
        notes,
        terms: CONFIG.DEFAULT_TERMS,
        currency: CONFIG.DEFAULT_CURRENCY,
      };
    },
    [client, validUntil, items, notes, discount, payMethod, customPaypalLink]
  );

  // ── Generate ──
  const handleGenerate = () => {
    if (!client.name.trim()) {
      showToast("El nombre del cliente es obligatorio", "err");
      return;
    }
    if (items.length === 0) {
      showToast("Agrega al menos un servicio", "err");
      return;
    }
    const id = quoteId || generateQuoteId();
    if (!quoteId) setQuoteId(id);
    const q = buildQuote(id);
    setCurrentQuote(q);
    showToast(`Cotización ${id} generada ✓`);
  };

  // ── PDF ──
  const handlePDF = async () => {
    if (!currentQuote) {
      showToast("Primero genera la cotización", "err");
      return;
    }
    const fullHTML = renderQuoteHTML(currentQuote);
    const ok = downloadPDF(fullHTML);
    if (ok) showToast("Abriendo PDF para imprimir/guardar ✓");
    else showToast("Error al generar PDF", "err");
  };

  // ── Share ──
  const handleShare = () => {
    if (!currentQuote) {
      showToast("Primero genera la cotización", "err");
      return;
    }
    const link = generateShareableLink(currentQuote);
    navigator.clipboard
      .writeText(link)
      .then(() => showToast("✅ Link copiado"))
      .catch(() => window.prompt("Copia este link:", link));
  };

  // ── New ──
  const handleNewQuote = () => {
    if (!window.confirm("¿Iniciar una cotización nueva?")) return;
    setClient({ ...emptyClient });
    setValidUntil(addDays(today(), CONFIG.DEFAULT_VALIDITY_DAYS));
    setItems([]);
    setNotes("");
    setDiscount("0");
    setPayMethod("100");
    setCustomPaypalLink("");
    setCurrentQuote(null);
    setQuoteId(null);
    showToast("Nueva cotización lista", "inf");
  };

  // ── Live preview: rebuild quote on changes if already generated ──
  const liveQuote = currentQuote
    ? buildQuote(currentQuote.id)
    : null;

  return (
    <div id="editor-view">
      <Topbar onNewQuote={handleNewQuote} />

      <div id="editor-main">
        {/* ── Left: Form ── */}
        <div id="form-panel">
          <div id="form-scroll">
            <ClientSection
              client={client}
              validUntil={validUntil}
              onChange={setClient}
              onValidChange={setValidUntil}
            />

            <ServicesSection
              activeServices={activeServices}
              items={items}
              onAddItem={handleAddItem}
              onRemoveItem={handleRemoveItem}
            />

            <NotesSection notes={notes} onChange={setNotes} />

            <PaymentSection
              discount={discount}
              payMethod={payMethod}
              customPaypalLink={customPaypalLink}
              items={items}
              onDiscountChange={setDiscount}
              onPayMethodChange={setPayMethod}
              onPaypalLinkChange={setCustomPaypalLink}
            />
          </div>

          <div id="form-footer">
            <button
              id="btn-generate"
              className="btn btn-orange"
              onClick={handleGenerate}
            >
              ✦ Generar cotización
            </button>
          </div>
        </div>

        {/* ── Right: Preview ── */}
        <PreviewPanel
          quote={liveQuote}
          onPDF={handlePDF}
          onShare={handleShare}
          onOpenServicePopup={setPopupServiceId}
        />
      </div>

      {/* ── Popup ── */}
      {popupServiceId && (
        <ServicePopup
          serviceId={popupServiceId}
          onClose={() => setPopupServiceId(null)}
        />
      )}
    </div>
  );
}
