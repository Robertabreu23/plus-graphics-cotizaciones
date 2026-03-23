// ════════════════════════════════════════════
//  Raw HTML string for PDF generation
// ════════════════════════════════════════════
import { CONFIG } from "./config";
import { fmt, fmtDate, today, addDays, calcQuote } from "./helpers";
import { getPaypalLink } from "./storage";

const LOGO_SVG = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="width:32px;height:32px;flex-shrink:0;display:block">
  <circle cx="32" cy="32" r="30" fill="#0E1018"/>
  <path d="M32 4 A28 28 0 0 1 60 32" stroke="#3AABF0" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M60 32 A28 28 0 0 1 32 60" stroke="#1C6A9A" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M32 60 A28 28 0 0 1 4 32" stroke="#3AABF0" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M4 32 A28 28 0 0 1 32 4" stroke="#1C6A9A" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="27" y="14" width="10" height="36" rx="2" fill="#F5A000"/>
  <rect x="14" y="27" width="36" height="10" rx="2" fill="#F5A000"/>
</svg>`;

export const PDF_STYLES = `
  #quote-pdf-wrap {
    width: 780px; margin: 0 auto;
    background: #191C28; border-radius: 12px;
    overflow: hidden; border: 1px solid #252840;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    line-height: 1.6; color: #E4E6F0;
  }
  .q-gradient-bar {
    height: 3px; width: 100%;
    background: linear-gradient(90deg, #F5A000 0%, #3AABF0 100%);
  }
  .q-head {
    padding: 28px 34px 22px; position: relative; overflow: hidden;
    border-bottom: 1px solid #252840;
    background: linear-gradient(135deg, rgba(245,160,0,.04) 0%, transparent 60%);
  }
  .q-head-wm {
    position: absolute; right: 20px; top: 50%; transform: translateY(-50%);
    font-family: 'Syne', sans-serif; font-size: 56px; font-weight: 800;
    color: rgba(255,255,255,.025); pointer-events: none; user-select: none;
  }
  .q-head-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
  .q-brand-row { display: flex; align-items: center; gap: 12px; }
  .q-company-name { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: #F5A000; }
  .q-company-meta { font-size: 12px; color: #9298B5; margin-top: 3px; line-height: 1.8; }
  .q-id-block { text-align: right; flex-shrink: 0; }
  .q-id { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800; color: #F5A000; }
  .q-dates { font-size: 12px; color: #9298B5; margin-top: 4px; line-height: 1.8; }
  .q-client-row { margin-top: 18px; padding-top: 18px; border-top: 1px solid #252840; }
  .q-sec-lbl { font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #484D6B; margin-bottom: 4px; }
  .q-client-name { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: #FFFFFF; }
  .q-client-meta { font-size: 12px; color: #9298B5; line-height: 1.8; margin-top: 2px; }

  .q-body { padding: 0 34px; }
  .q-items-head {
    display: grid; grid-template-columns: 1fr 68px 88px 88px; gap: 8px;
    padding: 10px 0; border-bottom: 1px solid #252840;
    font-size: 10.5px; font-weight: 700; letter-spacing: 1px;
    text-transform: uppercase; color: #484D6B;
  }
  .q-item-row {
    display: grid; grid-template-columns: 1fr 68px 88px 88px; gap: 8px;
    padding: 13px 0; border-bottom: 1px solid #252840; align-items: start;
  }
  .q-item-name { font-weight: 600; font-size: 13.5px; color: #E4E6F0; }
  .q-item-desc { font-size: 11.5px; color: #9298B5; margin-top: 3px; }
  .q-item-qty, .q-item-up { font-size: 13.5px; color: #9298B5; }
  .q-item-st { font-size: 13.5px; font-weight: 700; color: #FFFFFF; }

  .q-totals { padding: 14px 0; }
  .q-tot-row { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; font-size: 13.5px; }
  .q-tot-row.sub { color: #9298B5; }
  .q-tot-row.disc { color: #22C55E; font-weight: 500; }
  .q-divider { height: 1px; background: #252840; margin: 6px 0; }
  .q-tot-row.total {
    background: rgba(245,160,0,.10); border: 1px solid rgba(245,160,0,.18);
    border-radius: 5px; padding: 12px 16px; margin-top: 6px;
  }
  .q-tot-row.total .tlabel { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: #E4E6F0; }
  .q-tot-row.total .tamount { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: #F5A000; }

  .q-pay {
    margin: 0 34px 18px; padding: 16px 18px;
    background: rgba(58,171,240,.09); border: 1px solid rgba(58,171,240,.18); border-radius: 8px;
  }
  .q-pay-title {
    font-family: 'Syne', sans-serif; font-size: 10.5px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase; color: #3AABF0; margin-bottom: 11px;
  }
  .q-pay-row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 13px; }
  .q-pay-row .lbl { color: #9298B5; }
  .q-pay-row .amt { font-weight: 600; color: #E4E6F0; }
  .q-pay-divider { height: 1px; background: rgba(58,171,240,.15); margin: 9px 0; }
  .pp-btn {
    display: flex; align-items: center; justify-content: center; gap: 10px;
    width: 100%; background: #0070BA; color: #fff;
    padding: 12px 18px; border-radius: 5px;
    font-weight: 700; font-size: 14px; border: none;
    margin-top: 10px; text-decoration: none;
  }
  .pp-btn img { height: 19px; }

  .q-notes { margin: 0 34px 16px; }
  .q-notes-text { font-size: 13px; color: #9298B5; white-space: pre-line; margin-top: 4px; }
  .q-terms {
    margin: 0 34px 26px; padding: 14px 18px;
    background: #13151F; border: 1px solid #252840; border-radius: 8px;
  }
  .q-terms-title { font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #484D6B; margin-bottom: 7px; }
  .q-terms-text { font-size: 12px; color: #484D6B; line-height: 1.9; white-space: pre-line; }
  .q-foot {
    padding: 14px 34px; border-top: 1px solid #252840; text-align: center;
    font-size: 11px; color: #484D6B;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
`;

export function renderQuoteHTML(q) {
  const calc = calcQuote(q.items, q.discountPercent, q.paymentMethod);
  const { subtotal, discountAmount, total, payment1Amount, payment2Amount } = calc;
  const cur = CONFIG.DEFAULT_CURRENCY;
  const ppLink = q.customPaypalLink || getPaypalLink();

  const itemsHTML = (q.items || [])
    .map(
      (it) => `
    <div class="q-item-row">
      <div>
        <div class="q-item-name">${it.name || ""}</div>
        ${it.description ? `<div class="q-item-desc">${it.description}</div>` : ""}
      </div>
      <div class="q-item-qty">${it.quantity || 1}<br><span style="font-size:10.5px;color:#484D6B">${it.unit || ""}</span></div>
      <div class="q-item-up">$${fmt(it.unitPrice)}</div>
      <div class="q-item-st">$${fmt(it.subtotal)}</div>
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
    <a href="${ppLink}" class="pp-btn">
      <img src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png" alt="PayPal" onerror="this.style.display='none'" />
      <span>Pagar primer pago · $${fmt(payment1Amount)} ${cur}</span>
    </a>`
      : `
    <div class="q-pay-row"><span class="lbl">Pago único al inicio del proyecto:</span><span class="amt">$${fmt(total)} ${cur}</span></div>
    <div class="q-pay-divider"></div>
    <a href="${ppLink}" class="pp-btn">
      <img src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png" alt="PayPal" onerror="this.style.display='none'" />
      <span>Pagar $${fmt(total)} ${cur}</span>
    </a>`;

  const notesHTML = q.notes
    ? `<div class="q-notes">
        <div class="q-sec-lbl">Notas</div>
        <div class="q-notes-text">${q.notes}</div>
      </div>`
    : "";

  const html = `
    <div id="quote-pdf-wrap">
      <div class="q-gradient-bar"></div>

      <div class="q-head">
        <div class="q-head-wm">${q.id || ""}</div>
        <div class="q-head-grid">
          <div class="q-brand-row">
            ${LOGO_SVG}
            <div>
              <div class="q-company-name">${CONFIG.COMPANY_NAME}</div>
              <div class="q-company-meta">${CONFIG.COMPANY_EMAIL}<br>${CONFIG.COMPANY_PHONE}<br>${CONFIG.COMPANY_WEBSITE}</div>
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
        <div class="q-items-head">
          <span>Servicio</span><span>Cant.</span><span>Precio/u.</span><span>Subtotal</span>
        </div>
        ${itemsHTML || '<div style="padding:22px 0;color:#484D6B;text-align:center;font-size:13px">Sin ítems</div>'}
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

      <div class="q-pay">
        <div class="q-pay-title">Forma de Pago</div>
        ${payHTML}
      </div>

      ${notesHTML}

      <div class="q-terms">
        <div class="q-terms-title">Términos y Condiciones</div>
        <div class="q-terms-text">${q.terms || CONFIG.DEFAULT_TERMS}</div>
      </div>

      <div class="q-foot">
        ${LOGO_SVG}
        <span>${CONFIG.COMPANY_NAME} &nbsp;·&nbsp; ${CONFIG.COMPANY_WEBSITE} &nbsp;·&nbsp; ${CONFIG.COMPANY_EMAIL}</span>
      </div>
    </div>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Cotización ${q.id || ""}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap" rel="stylesheet"/>
  <style>
    ${PDF_STYLES}
    @media print {
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      body { margin: 0; }
      #quote-pdf-wrap { border: none; box-shadow: none; border-radius: 0; }
    }
  </style>
</head>
<body style="background:#08090D;margin:0;padding:16px">
  ${html}
</body>
</html>`;
}
