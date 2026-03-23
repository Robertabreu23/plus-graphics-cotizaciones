import React from "react";
import { ToastProvider } from "./components/common/Toast";
import EditorView from "./components/editor/EditorView";
import ClientView from "./components/client/ClientView";
import AdminView from "./components/admin/AdminView";
import { unpackQuote } from "./utils/url";

function AppContent() {
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view");
  const qData = params.get("q");

  // ── Client view ──
  if (view === "client" && qData) {
    try {
      const raw = JSON.parse(decodeURIComponent(atob(qData)));
      const quote = raw.it ? unpackQuote(raw) : raw;
      return <ClientView quote={quote} />;
    } catch {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            color: "var(--pg-faint)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 38, marginBottom: 12 }}>⚠️</p>
            <p>Cotización inválida o expirada.</p>
          </div>
        </div>
      );
    }
  }

  // ── Admin view ──
  if (view === "admin") {
    return <AdminView />;
  }

  // ── Editor view (default) ──
  return <EditorView />;
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
