// ════════════════════════════════════════════
//  LOCAL STORAGE
// ════════════════════════════════════════════
import { CONFIG, DEFAULT_SERVICES } from "./config";

// ── Servicios ──
export function getServices() {
  try {
    const raw = localStorage.getItem("pg_services");
    if (!raw) {
      localStorage.setItem("pg_services", JSON.stringify(DEFAULT_SERVICES));
      return DEFAULT_SERVICES;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_SERVICES;
  }
}

export function saveServices(services) {
  localStorage.setItem("pg_services", JSON.stringify(services));
}

// ── PayPal ──
export function getPaypalLink() {
  return localStorage.getItem("pg_paypal_link") || CONFIG.PAYPAL_BUTTON_LINK;
}

export function savePaypalLink(url) {
  localStorage.setItem("pg_paypal_link", url.trim());
}

// ── Quote ID ──
export function generateQuoteId() {
  const year = new Date().getFullYear();
  const n = (parseInt(localStorage.getItem("pg_quote_counter") || "0")) + 1;
  localStorage.setItem("pg_quote_counter", n.toString());
  return `${CONFIG.QUOTE_PREFIX}-${year}-${n.toString().padStart(3, "0")}`;
}
