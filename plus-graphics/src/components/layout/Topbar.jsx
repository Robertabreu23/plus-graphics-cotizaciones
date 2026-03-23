import React from "react";
import Logo from "../common/Logo";

export default function Topbar({ onNewQuote }) {
  return (
    <div id="topbar">
      <div className="topbar-left">
        <Logo />
        <div className="topbar-divider" />
        <div>
          <div className="topbar-title">Plus Graphics</div>
          <div className="topbar-sub">Generador de Cotizaciones</div>
        </div>
      </div>
      <div className="topbar-right">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => window.open("?view=admin", "_blank")}
        >
          ⚙️ Admin
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onNewQuote}>
          + Nueva
        </button>
      </div>
    </div>
  );
}
