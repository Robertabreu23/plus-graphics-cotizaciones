import React, { useState } from "react";
import Logo from "../common/Logo";
import ServiceForm from "./ServiceForm";
import { useToast } from "../common/Toast";
import { useServices } from "../../hooks/useServices";
import { getPaypalLink, savePaypalLink, saveServices as persistServices } from "../../utils/storage";
import { CONFIG } from "../../utils/config";
import { fmt } from "../../utils/helpers";

export default function AdminView() {
  const showToast = useToast();
  const { services, save, addService, updateService, deleteService } = useServices();

  const [ppLink, setPpLink] = useState(getPaypalLink());
  const [editingSvc, setEditingSvc] = useState(undefined); // undefined=hidden, null=new, object=edit
  const activeCount = services.filter((s) => s.active).length;

  // ── PayPal ──
  const handleSavePaypal = () => {
    if (!ppLink.trim()) {
      showToast("Ingresa un link válido", "err");
      return;
    }
    savePaypalLink(ppLink.trim());
    showToast("Link de PayPal guardado ✓");
  };

  const handleResetPaypal = () => {
    setPpLink(CONFIG.PAYPAL_BUTTON_LINK);
    savePaypalLink(CONFIG.PAYPAL_BUTTON_LINK);
    showToast("Link de PayPal restablecido ✓");
  };

  // ── Services CRUD ──
  const handleSaveSvc = (svc) => {
    if (editingSvc === null) {
      // New
      const ok = addService(svc);
      if (!ok) {
        showToast("Ya existe un servicio con ese ID", "err");
        return;
      }
    } else {
      // Edit
      updateService(svc);
    }
    showToast("✅ Servicio guardado");
    setEditingSvc(undefined);
  };

  const handleDeleteSvc = (id) => {
    if (!window.confirm("¿Eliminar?")) return;
    deleteService(id);
    showToast("Eliminado");
  };

  // ── Export / Import ──
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(services, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "pg_services.json";
    a.click();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!Array.isArray(data)) throw new Error();
        save(data);
        showToast("Importado ✓");
      } catch {
        showToast("JSON inválido", "err");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div id="admin-view">
      {/* ── Top bar ── */}
      <div className="admin-top">
        <div className="admin-brand">
          <Logo />
          Plus Graphics <span className="admin-tag">ADMIN</span>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <button className="btn btn-ghost btn-sm" onClick={handleExport}>
            ⬆ Exportar
          </button>
          <label className="btn btn-ghost btn-sm" style={{ cursor: "pointer" }}>
            ⬇ Importar
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: "none" }}
            />
          </label>
          <a href="/" className="btn btn-ghost btn-sm">
            ← Editor
          </a>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="admin-body">
        {/* PayPal section */}
        <div className="admin-section">
          <div className="admin-section-title">Link de PayPal</div>
          <div className="admin-section-sub">
            Se usa en el botón de pago de todas las cotizaciones
          </div>
          <div className="pp-save-row">
            <input
              type="text"
              value={ppLink}
              onChange={(e) => setPpLink(e.target.value)}
              placeholder="https://www.paypal.com/ncp/payment/..."
            />
            <button className="btn btn-orange btn-sm" onClick={handleSavePaypal}>
              Guardar
            </button>
            <button className="btn btn-ghost btn-sm" onClick={handleResetPaypal}>
              Reset
            </button>
          </div>
          <div className="pp-current">
            Link activo: <span>{getPaypalLink()}</span>
          </div>
        </div>

        {/* Services header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div>
            <div className="admin-h-title">Catálogo de Servicios</div>
            <div className="admin-h-sub">
              {activeCount} activo{activeCount !== 1 ? "s" : ""} · {services.length} en
              total
            </div>
          </div>
          <button
            className="btn btn-orange btn-sm"
            onClick={() => setEditingSvc(null)}
          >
            + Agregar servicio
          </button>
        </div>

        {/* Service form (add/edit) */}
        {editingSvc !== undefined && (
          <ServiceForm
            service={editingSvc}
            onSave={handleSaveSvc}
            onCancel={() => setEditingSvc(undefined)}
          />
        )}

        {/* Service list */}
        <div className="svc-list">
          {services.length === 0 ? (
            <div className="empty-list">No hay servicios. Agrega el primero →</div>
          ) : (
            services.map((s) => (
              <div className="svc-card" key={s.id}>
                <div className="svc-info">
                  <div className="svc-name">{s.name}</div>
                  <div className="svc-desc">{s.description}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="svc-price">${fmt(s.price)}</div>
                  <div className="svc-unit">{s.unit}</div>
                </div>
                <span className={`svc-status ${s.active ? "s-active" : "s-inactive"}`}>
                  {s.active ? "Activo" : "Inactivo"}
                </span>
                <div className="svc-actions">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setEditingSvc(s)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteSvc(s.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
