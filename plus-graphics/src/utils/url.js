// ════════════════════════════════════════════
//  URL COMPRIMIDA — Shareable links
// ════════════════════════════════════════════
import { CONFIG } from "./config";
import { getServices, getPaypalLink } from "./storage";

export function packQuote(q) {
  return {
    i: q.id,
    dt: q.date,
    v: q.validUntil,
    cn: q.client?.name,
    cc: q.client?.company,
    ce: q.client?.email,
    cp: q.client?.phone,
    it: (q.items || []).map((x) => ({
      s: x.serviceId,
      n: x.name,
      q: x.quantity,
      u: x.unit,
      up: x.unitPrice,
      st: x.subtotal,
    })),
    d: q.discountPercent,
    pm: q.paymentMethod,
    nt: q.notes || "",
    pl: q.customPaypalLink || "",
  };
}

export function unpackQuote(p) {
  const services = getServices();
  return {
    id: p.i,
    date: p.dt,
    validUntil: p.v,
    client: { name: p.cn, company: p.cc, email: p.ce, phone: p.cp },
    items: (p.it || []).map((x) => {
      const svc = services.find((s) => s.id === x.s);
      return {
        serviceId: x.s,
        name: x.n,
        description: svc?.description || "",
        quantity: x.q,
        unit: x.u,
        unitPrice: x.up,
        subtotal: x.st,
      };
    }),
    discountPercent: p.d,
    paymentMethod: p.pm,
    notes: p.nt,
    customPaypalLink: p.pl || "",
    terms: CONFIG.DEFAULT_TERMS,
    currency: CONFIG.DEFAULT_CURRENCY,
    paypalLink: p.pl || getPaypalLink(),
  };
}

export function generateShareableLink(q) {
  const enc = btoa(encodeURIComponent(JSON.stringify(packQuote(q))));
  return `${window.location.origin}${window.location.pathname}?view=client&q=${enc}`;
}
