import React from "react";
import Logo from "../common/Logo";
import { CONFIG } from "../../utils/config";
import { fmt, fmtDate, today, addDays, calcQuote } from "../../utils/helpers";
import { getPaypalLink } from "../../utils/storage";

export default function QuoteDocument({ quote, onOpenServicePopup }) {
  const q = quote;
  const calc = calcQuote(q.items, q.discountPercent, q.paymentMethod);
  const { subtotal, discountAmount, total, payment1Amount, payment2Amount } = calc;
  const cur = CONFIG.DEFAULT_CURRENCY;
  const ppLink = q.customPaypalLink || getPaypalLink();

  return (
    <div id="quote-preview">
      {/* ── Header ── */}
      <div className="q-head">
        <div className="q-head-bg" />
        <div className="q-head-wm">{q.id || ""}</div>
        <div className="q-head-grid">
          <div>
            <div className="q-brand-row">
              <Logo />
              <div>
                <div className="q-company-name">{CONFIG.COMPANY_NAME}</div>
                <div className="q-company-meta">
                  {CONFIG.COMPANY_EMAIL}
                  <br />
                  {CONFIG.COMPANY_PHONE}
                  <br />
                  {CONFIG.COMPANY_WEBSITE}
                </div>
              </div>
            </div>
          </div>
          <div className="q-id-block">
            <div className="q-id">{q.id || "BORRADOR"}</div>
            <div className="q-dates">
              Emisión: {fmtDate(q.date || today())}
              <br />
              Válida hasta:{" "}
              {fmtDate(q.validUntil || addDays(today(), CONFIG.DEFAULT_VALIDITY_DAYS))}
            </div>
          </div>
        </div>
        <div className="q-client-row">
          <div className="q-sec-lbl">Cotización para</div>
          <div className="q-client-name">{q.client?.name || "—"}</div>
          <div
            className="q-client-meta"
            dangerouslySetInnerHTML={{
              __html: [q.client?.company, q.client?.email, q.client?.phone]
                .filter(Boolean)
                .join("<br>"),
            }}
          />
        </div>
      </div>

      {/* ── Items table ── */}
      <div className="q-body">
        <div className="q-items-head">
          <span>Servicio</span>
          <span>Cant.</span>
          <span>Precio/u.</span>
          <span>Subtotal</span>
          <span></span>
        </div>

        {(!q.items || q.items.length === 0) ? (
          <div
            style={{
              padding: "22px 0",
              color: "var(--pg-faint)",
              textAlign: "center",
              fontSize: "13px",
            }}
          >
            Sin ítems
          </div>
        ) : (
          q.items.map((it, i) => (
            <div className="q-item-row" key={i}>
              <div>
                <div className="q-item-name">{it.name || ""}</div>
                {it.description && (
                  <div className="q-item-desc">{it.description}</div>
                )}
              </div>
              <div className="q-item-qty">
                {it.quantity || 1}
                <br />
                <span style={{ fontSize: "10.5px", color: "var(--pg-faint)" }}>
                  {it.unit || ""}
                </span>
              </div>
              <div className="q-item-up">${fmt(it.unitPrice)}</div>
              <div className="q-item-st">${fmt(it.subtotal)}</div>
              <div>
                {it.serviceId && (
                  <button
                    className="q-info-btn no-print"
                    onClick={() => onOpenServicePopup?.(it.serviceId)}
                    title="Ver detalles"
                  >
                    ℹ️
                  </button>
                )}
              </div>
            </div>
          ))
        )}

        {/* ── Totals ── */}
        <div className="q-totals">
          <div className="q-tot-row sub">
            <span>Subtotal</span>
            <span>${fmt(subtotal)}</span>
          </div>
          {+q.discountPercent > 0 && (
            <div className="q-tot-row disc">
              <span>Descuento ({q.discountPercent}%)</span>
              <span>− ${fmt(discountAmount)}</span>
            </div>
          )}
          <div className="q-divider" />
          <div className="q-tot-row total">
            <span className="tlabel">TOTAL</span>
            <span className="tamount">
              ${fmt(total)}
              <span style={{ fontSize: "13px", fontWeight: 400, opacity: 0.5 }}>
                {" "}
                {cur}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Payment ── */}
      <div className="q-pay">
        <div className="q-pay-title">Forma de Pago</div>
        {q.paymentMethod === "60-40" ? (
          <>
            <div className="q-pay-row">
              <span className="lbl">Primer pago (60%) — Al iniciar:</span>
              <span className="amt">
                ${fmt(payment1Amount)} {cur}
              </span>
            </div>
            <div className="q-pay-row">
              <span className="lbl">Segundo pago (40%) — Al finalizar:</span>
              <span className="amt">
                ${fmt(payment2Amount)} {cur}
              </span>
            </div>
            <div className="q-pay-divider" />
            <a href={ppLink} target="_blank" rel="noopener noreferrer" className="pp-btn">
              <img
                src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png"
                alt="PayPal"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "inline";
                }}
              />
              <span style={{ display: "none", fontStyle: "italic", fontWeight: 800, letterSpacing: "1px" }}>
                PayPal
              </span>
              <span>
                Pagar primer pago · ${fmt(payment1Amount)} {cur}
              </span>
            </a>
          </>
        ) : (
          <>
            <div className="q-pay-row">
              <span className="lbl">Pago único al inicio del proyecto:</span>
              <span className="amt">
                ${fmt(total)} {cur}
              </span>
            </div>
            <div className="q-pay-divider" />
            <a href={ppLink} target="_blank" rel="noopener noreferrer" className="pp-btn">
              <img
                src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png"
                alt="PayPal"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "inline";
                }}
              />
              <span style={{ display: "none", fontStyle: "italic", fontWeight: 800, letterSpacing: "1px" }}>
                PayPal
              </span>
              <span>
                Pagar ${fmt(total)} {cur}
              </span>
            </a>
          </>
        )}
      </div>

      {/* ── Notes ── */}
      {q.notes && (
        <div className="q-notes">
          <div className="q-sec-lbl">Notas</div>
          <div
            style={{
              fontSize: "13px",
              color: "var(--pg-muted)",
              whiteSpace: "pre-line",
              marginTop: "4px",
            }}
          >
            {q.notes}
          </div>
        </div>
      )}

      {/* ── Terms ── */}
      <div className="q-terms">
        <div className="q-terms-title">Términos y Condiciones</div>
        <div className="q-terms-text">{q.terms || CONFIG.DEFAULT_TERMS}</div>
      </div>

      {/* ── Footer ── */}
      <div className="q-foot">
        <Logo size={20} />
        <span>
          {CONFIG.COMPANY_NAME} &nbsp;·&nbsp; {CONFIG.COMPANY_WEBSITE} &nbsp;·&nbsp;{" "}
          {CONFIG.COMPANY_EMAIL}
        </span>
      </div>
    </div>
  );
}
