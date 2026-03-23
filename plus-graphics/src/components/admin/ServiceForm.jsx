import React, { useState } from "react";
import { UNIT_OPTIONS } from "../../utils/config";

export default function ServiceForm({ service, onSave, onCancel }) {
  const isEdit = !!service;

  const [name, setName] = useState(service?.name || "");
  const [id, setId] = useState(service?.id || "");
  const [description, setDescription] = useState(service?.description || "");
  const [unit, setUnit] = useState(service?.unit || "proyecto");
  const [price, setPrice] = useState(service?.price || 0);
  const [active, setActive] = useState(service?.active !== false);
  const [contextImage, setContextImage] = useState(service?.contextImage || "");
  const [exampleImages, setExampleImages] = useState(
    service?.exampleImages || ["", "", "", "", ""]
  );

  const updateExample = (i, val) => {
    const copy = [...exampleImages];
    copy[i] = val;
    setExampleImages(copy);
  };

  const handleSave = () => {
    if (!name.trim() || !id.trim()) return;
    onSave({
      id: id.trim().toLowerCase().replace(/\s+/g, "_"),
      name: name.trim(),
      description: description.trim(),
      unit,
      price: parseFloat(price) || 0,
      active,
      contextImage: contextImage.trim(),
      exampleImages: exampleImages.map((u) => u.trim()),
    });
  };

  return (
    <div className="af-wrap">
      <div className="af-title">{isEdit ? "Editar" : "Nuevo"} servicio</div>

      <div className="af-grid">
        <div className="af-field">
          <label className="af-label">Nombre *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Logo / Identidad visual"
          />
        </div>
        <div className="af-field">
          <label className="af-label">
            ID único * {isEdit ? "(no editable)" : ""}
          </label>
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="logo"
            readOnly={isEdit}
            style={isEdit ? { opacity: 0.5 } : {}}
          />
        </div>
        <div className="af-field full">
          <label className="af-label">Descripción</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="af-field">
          <label className="af-label">Unidad</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <div className="af-field">
          <label className="af-label">Precio (USD)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="af-field full">
          <label className="af-label">Estado</label>
          <div className="radio-row">
            <label className="radio-opt">
              <input
                type="radio"
                name="svc-active"
                checked={active}
                onChange={() => setActive(true)}
              />{" "}
              Activo
            </label>
            <label className="radio-opt">
              <input
                type="radio"
                name="svc-active"
                checked={!active}
                onChange={() => setActive(false)}
              />{" "}
              Inactivo
            </label>
          </div>
        </div>
      </div>

      <hr className="af-divider" />

      <div className="af-sub">Imágenes</div>
      <div className="af-img-tip">
        <strong>📌 Cómo agregar imágenes</strong>
        Las URLs deben ser directas y públicas (terminar en .jpg, .png, .webp).
        <br />
        <strong>Imgur:</strong> sube → clic derecho en la imagen → "Copiar
        dirección de imagen"
        <br />
        <strong>Google Drive:</strong> obtener enlace → cambiar URL a:{" "}
        <code
          style={{
            fontSize: "11px",
            background: "rgba(0,0,0,.3)",
            padding: "1px 5px",
            borderRadius: "3px",
          }}
        >
          drive.google.com/uc?export=view&id=ID
        </code>
        <br />
        ⚠️ URLs de páginas web (no de imágenes directas) no funcionarán.
      </div>

      {/* Imagen de contexto */}
      <div className="af-field full" style={{ marginBottom: 11 }}>
        <label className="af-label">
          Imagen de contexto (mockup del diseño en uso)
        </label>
        <div className="af-img-row">
          <input
            type="text"
            value={contextImage}
            onChange={(e) => setContextImage(e.target.value)}
            placeholder="https://..."
          />
          <div className="af-prev">
            {contextImage && <img src={contextImage} alt="" />}
          </div>
        </div>
      </div>

      {/* Imágenes de ejemplo */}
      {exampleImages.map((url, i) => (
        <div className="af-field full" key={i} style={{ marginBottom: 8 }}>
          <label className="af-label">Ejemplo {i + 1}</label>
          <div className="af-img-row">
            <input
              type="text"
              value={url}
              onChange={(e) => updateExample(i, e.target.value)}
              placeholder="https://..."
            />
            <div className="af-prev">
              {url && <img src={url} alt="" />}
            </div>
          </div>
        </div>
      ))}

      <div className="af-footer">
        <button className="btn btn-ghost" onClick={onCancel}>
          Cancelar
        </button>
        <button className="btn btn-orange" onClick={handleSave}>
          Guardar servicio
        </button>
      </div>
    </div>
  );
}
