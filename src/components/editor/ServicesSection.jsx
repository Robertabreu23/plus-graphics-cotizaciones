import React, { useState, useRef } from "react";
import FormSection from "./FormSection";
import { fmt } from "../../utils/helpers";

export default function ServicesSection({ activeServices, items, onAddItem, onRemoveItem }) {
  const [selectedId, setSelectedId] = useState("");
  const [qty, setQty] = useState("1");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");

  const handleServiceChange = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    const svc = activeServices.find((s) => s.id === id);
    if (svc) setPrice(String(svc.price));
  };

  const handleAdd = () => {
    if (!selectedId) return;
    const svc = activeServices.find((s) => s.id === selectedId);
    if (!svc) return;

    const quantity = Math.max(1, parseInt(qty) || 1);
    const unitPrice = price !== "" ? parseFloat(price) : svc.price;
    const description = desc.trim() || svc.description || "";

    onAddItem({
      serviceId: svc.id,
      name: svc.name,
      description,
      quantity,
      unit: svc.unit,
      unitPrice,
      subtotal: quantity * unitPrice,
    });

    setSelectedId("");
    setQty("1");
    setPrice("");
    setDesc("");
  };

  return (
    <FormSection
      icon="🛠️"
      title="Servicios"
      badge={`${items.length} ítem${items.length !== 1 ? "s" : ""}`}
    >
      {/* Fila 1: Selector + Cantidad */}
      <div className="add-row-1">
        <div className="fg">
          <label className="flabel">Servicio del catálogo</label>
          <select value={selectedId} onChange={handleServiceChange}>
            <option value="">— Selecciona un servicio —</option>
            {activeServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (${fmt(s.price)}/{s.unit})
              </option>
            ))}
          </select>
        </div>
        <div className="fg">
          <label className="flabel">Cant.</label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            style={{ textAlign: "center" }}
          />
        </div>
      </div>

      {/* Fila 2: Precio + Descripción + Botón */}
      <div className="add-row-2">
        <div className="fg">
          <label className="flabel">Precio/u. ($)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="fg">
          <label className="flabel">Descripción (opcional)</label>
          <input
            type="text"
            placeholder="Detalle del servicio..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>
        <div style={{ paddingTop: 18 }}>
          <button
            className="btn btn-orange btn-sm"
            onClick={handleAdd}
            style={{ whiteSpace: "nowrap" }}
          >
            + Agregar
          </button>
        </div>
      </div>

      {/* Lista de ítems */}
      <div className="items-list">
        {items.length === 0 ? (
          <div className="empty-items">
            Selecciona un servicio y presiona + Agregar
          </div>
        ) : (
          items.map((it, i) => (
            <div className="item-card" key={i}>
              <div className="item-card-dot" />
              <div className="item-card-info">
                <div className="item-card-name">{it.name}</div>
                <div className="item-card-meta">
                  {it.quantity} {it.unit} × ${fmt(it.unitPrice)}
                </div>
              </div>
              <div className="item-card-price">${fmt(it.subtotal)}</div>
              <button
                className="btn-icon"
                onClick={() => onRemoveItem(i)}
                title="Eliminar"
              >
                🗑
              </button>
            </div>
          ))
        )}
      </div>
    </FormSection>
  );
}
