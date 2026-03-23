// ════════════════════════════════════════════
//  Raw HTML string for PDF generation
//  (html2pdf needs a DOM string, not React)
// ════════════════════════════════════════════
import { CONFIG } from "./config";
import { fmt, fmtDate, today, addDays, calcQuote } from "./helpers";
import { getPaypalLink } from "./storage";

const LOGO_SVG = `<svg class="pg-logo-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="width:32px;height:32px;flex-shrink:0">
  <circle cx="32" cy="32" r="30" fill="#0E1018"/>
  <path d="M32 4 A28 28 0 0 1 60 32" stroke="#3AABF0" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M60 32 A28 28 0 0 1 32 60" stroke="#1C6A9A" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M32 60 A28 28 0 0 1 4 32" stroke="#3AABF0" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M4 32 A28 28 0 0 1 32 4" stroke="#1C6A9A" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="27" y="14" width="10" height="36" rx="2" fill="#F5A000"/>
  <rect x="14" y="27" width="36" height="10" rx="2" fill="#F5A000"/>
</svg>`;

export function renderQuoteHTML(q) {
  const calc = calcQuote(q.items, q.discountPercent, q.paymentMethod);
  const { subtotal, discountAmount, total, payment1Amount, payment2Amount } = calc;
  const cur = CONFIG.DEFAULT_CURRENCY;
  const ppLink = q.customPaypalLink || getPaypalLink();

  const itemsHTML = (q.items || [])
    .map(
      (it) => `
    <div class="q-item-row">
      <div><div class="q-item-name">${it.name || ""}</div>${it.description ? `<div class="q-item-desc">${it.description}</div>` : ""}</div>
      <div class="q-item-qty">${it.quantity || 1}<br><span style="font-size:10.5px;color:var(--pg-faint)">${it.unit || ""}</span></div>
      <div class="q-item-up">$${fmt(it.unitPrice)}</div>
      <div class="q-item-st">$${fmt(it.subtotal)}</div>
      <div></div>
    </div>`
    )
    .join("");

  const discRow =
    +q.discountPercent > 0
      ? `<div class="q-tot-row disc"><span>Descuento (${q.discountPercent}%)</span><span>− $${fmt(discountAmount)}</span></div>`
      : "";

  const payHTML =
    q.paymentMethod === "60-40"
      ? `
    <div class="q-pay-row"><span class="lbl">Primer pago (60%) — Al iniciar:</span><span class="amt">$${fmt(payment1Amount)} ${cur}</span></div>
    <div class="q-pay-row"><span class="lbl">Segundo pago (40%) — Al finalizar:</span><span class="amt">$${fmt(payment2Amount)} ${cur}</span></div>
    <div class="q-pay-divider"></div>
    <a href="${ppLink}" target="_blank" class="pp-btn">
      <img src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png" alt="PayPal" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'" />
      <span style="display:none;font-style:italic;font-weight:800;letter-spacing:1px">PayPal</span>
      <span>Pagar primer pago · $${fmt(payment1Amount)} ${cur}</span>
    </a>`
      : `
    <div class="q-pay-row"><span class="lbl">Pago único al inicio del proyecto:</span><span class="amt">$${fmt(total)} ${cur}</span></div>
    <div class="q-pay-divider"></div>
    <a href="${ppLink}" target="_blank" class="pp-btn">
      <img src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png" alt="PayPal" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'" />
      <span style="display:none;font-style:italic;font-weight:800;letter-spacing:1px">PayPal</span>
      <span>Pagar $${fmt(total)} ${cur}</span>
    </a>`;

  const notesHTML = q.notes
    ? `<div class="q-notes"><div class="q-sec-lbl">Notas</div><div style="font-size:13px;color:var(--pg-muted);white-space:pre-line;margin-top:4px">${q.notes}</div></div>`
    : "";

  return `
    <div id="quote-preview">
      <div class="q-head">
        <div class="q-head-bg"></div>
        <div class="q-head-wm">${q.id || ""}</div>
        <div class="q-head-grid">
          <div>
            <div class="q-brand-row">
              ${LOGO_SVG}
              <div>
                <div class="q-company-name">${CONFIG.COMPANY_NAME}</div>
                <div class="q-company-meta">${CONFIG.COMPANY_EMAIL}<br>${CONFIG.COMPANY_PHONE}<br>${CONFIG.COMPANY_WEBSITE}</div>
              </div>
            </div>
          </div>
          <div class="q-id-block">
            <div class="q-id">${q.id || "BORRADOR"}</div>
            <div class="q-dates">Emisión: ${fmtDate(q.date || today())}<br>Válida hasta: ${fmtDate(q.validUntil || addDays(today(), CONFIG.DEFAULT_VALIDITY_DAYS))}</div>
          </div>
        </div>
        <div class="q-client-row">
          <div class="q-sec-lbl">Cotización para</div>
          <div class="q-client-name">${q.client?.name || "—"}</div>
          <div class="q-client-meta">${[q.client?.company, q.client?.email, q.client?.phone].filter(Boolean).join("<br>")}</div>
        </div>
      </div>

      <div class="q-body">
        <div class="q-items-head"><span>Servicio</span><span>Cant.</span><span>Precio/u.</span><span>Subtotal</span><span></span></div>
        ${itemsHTML || '<div style="padding:22px 0;color:var(--pg-faint);text-align:center;font-size:13px">Sin ítems</div>'}
        <div class="q-totals">
          <div class="q-tot-row sub"><span>Subtotal</span><span>$${fmt(subtotal)}</span></div>
          ${discRow}
          <div class="q-divider"></div>
          <div class="q-tot-row total">
            <span class="tlabel">TOTAL</span>
            <span class="tamount">$${fmt(total)}<span style="font-size:13px;font-weight:400;opacity:.5"> ${cur}</span></span>
          </div>
        </div>
      </div>

      <div class="q-pay"><div class="q-pay-title">Forma de Pago</div>${payHTML}</div>
      ${notesHTML}
      <div class="q-terms"><div class="q-terms-title">Términos y Condiciones</div><div class="q-terms-text">${q.terms || CONFIG.DEFAULT_TERMS}</div></div>
      <div class="q-foot">
        ${LOGO_SVG}
        <span>${CONFIG.COMPANY_NAME} &nbsp;·&nbsp; ${CONFIG.COMPANY_WEBSITE} &nbsp;·&nbsp; ${CONFIG.COMPANY_EMAIL}</span>
      </div>
    </div>`;
}
