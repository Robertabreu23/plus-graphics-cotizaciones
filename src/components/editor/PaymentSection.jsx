import React from "react";
import FormSection from "./FormSection";
import { fmt, calcQuote } from "../../utils/helpers";
import { CONFIG } from "../../utils/config";
import { getPaypalLink } from "../../utils/storage";

export default function PaymentSection({
  discount,
  payMethod,
  customPaypalLink,
  items,
  onDiscountChange,
  onPayMethodChange,
  onPaypalLinkChange,
}) {
  const calc = calcQuote(items, discount, payMethod);
  const cur = CONFIG.DEFAULT_CURRENCY;
  const globalLink = getPaypalLink();

  return (
    <FormSection icon="💰" title="Descuento y forma de pago">
      {/* Descuento */}
      <div className="disc-wrap">
        <span className="ctrl-label">Descuento</span>
        <div className="disc-row">
          <input
            type="number"
            min="0"
            max="100"
            value={discount}
            onChange={(e) => onDiscountChange(e.target.value)}
            className="disc-input"
          />
          <span className="disc-pct">%</span>
        </div>
        <span
          id="disc-savings"
          style={{
            visibility: discount > 0 && calc.discountAmount > 0 ? "visible" : "hidden",
          }}
        >
          {discount > 0 && calc.discountAmount > 0
            ? `Ahorras $${fmt(calc.discountAmount)} ${cur}`
            : ""}
        </span>
      </div>

      <div style={{ height: 1, background: "var(--pg-border)", margin: "2px 0" }} />

      {/* Forma de pago */}
      <div>
        <span className="ctrl-label">Forma de pago</span>
        <div className="pay-options">
          <label className="pay-opt">
            <input
              type="radio"
              name="paymethod"
              value="100"
              checked={payMethod === "100"}
              onChange={() => onPayMethodChange("100")}
            />
            <div className="pay-card">
              <div className="pay-dot" />
              <div>
                <div className="pay-label">Pago completo al inicio</div>
                <div className="pay-amounts">
                  {calc.total > 0 ? (
                    <>Pago único: <strong>${fmt(calc.total)} {cur}</strong></>
                  ) : (
                    "Pago único"
                  )}
                </div>
              </div>
            </div>
          </label>
          <label className="pay-opt">
            <input
              type="radio"
              name="paymethod"
              value="60-40"
              checked={payMethod === "60-40"}
              onChange={() => onPayMethodChange("60-40")}
            />
            <div className="pay-card">
              <div className="pay-dot" />
              <div>
                <div className="pay-label">60% adelante / 40% al finalizar</div>
                <div className="pay-amounts">
                  {calc.total > 0 ? (
                    <>
                      1er: <strong>${fmt(calc.total * 0.6)} {cur}</strong> · 2do:{" "}
                      <strong>${fmt(calc.total * 0.4)} {cur}</strong>
                    </>
                  ) : (
                    "Dos pagos"
                  )}
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>

      <div style={{ height: 1, background: "var(--pg-border)", margin: "2px 0" }} />

      {/* Link de pago custom */}
      <div>
        <span className="ctrl-label">Link de pago (opcional)</span>
        <div
          style={{
            fontSize: "12px",
            color: "var(--pg-faint)",
            marginBottom: 7,
            lineHeight: 1.5,
          }}
        >
          Deja vacío para usar el link global. Ingresa uno diferente solo para esta
          cotización.
        </div>
        <input
          type="text"
          placeholder="Dejar vacío = usar link global"
          style={{ fontSize: "12.5px" }}
          value={customPaypalLink}
          onChange={(e) => onPaypalLinkChange(e.target.value)}
        />
        <div className="pp-custom-info">
          Link global activo:{" "}
          <span title={globalLink}>
            {globalLink.length > 48 ? globalLink.slice(0, 45) + "…" : globalLink}
          </span>
        </div>
      </div>
    </FormSection>
  );
}
