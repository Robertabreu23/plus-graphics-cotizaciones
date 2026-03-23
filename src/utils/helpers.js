// ════════════════════════════════════════════
//  UTILIDADES
// ════════════════════════════════════════════

export function today() {
  return new Date().toISOString().split("T")[0];
}

export function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x.toISOString().split("T")[0];
}

export function fmtDate(d) {
  if (!d) return "";
  const [y, m, dd] = d.split("-");
  const M = ["", "Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${dd} ${M[+m]} ${y}`;
}

export function fmt(n) {
  return Number(n || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calcQuote(items, discPct, payMethod) {
  const subtotal = (items || []).reduce((s, i) => s + (+i.subtotal || 0), 0);
  const discountAmount = subtotal * ((+discPct || 0) / 100);
  const total = subtotal - discountAmount;
  return {
    subtotal,
    discountAmount,
    total,
    payment1Amount: payMethod === "60-40" ? total * 0.6 : total,
    payment2Amount: payMethod === "60-40" ? total * 0.4 : 0,
  };
}
