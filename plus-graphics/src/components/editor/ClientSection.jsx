import React from "react";
import FormSection from "./FormSection";

export default function ClientSection({ client, validUntil, onChange, onValidChange }) {
  const handleChange = (field) => (e) => {
    onChange({ ...client, [field]: e.target.value });
  };

  return (
    <FormSection icon="👤" title="Cliente">
      <div className="frow">
        <div className="fg">
          <label className="flabel">Nombre *</label>
          <input
            type="text"
            placeholder="Carlos Méndez"
            value={client.name}
            onChange={handleChange("name")}
          />
        </div>
        <div className="fg">
          <label className="flabel">Empresa</label>
          <input
            type="text"
            placeholder="StreamerXYZ"
            value={client.company}
            onChange={handleChange("company")}
          />
        </div>
      </div>
      <div className="frow">
        <div className="fg">
          <label className="flabel">Email</label>
          <input
            type="email"
            placeholder="carlos@ejemplo.com"
            value={client.email}
            onChange={handleChange("email")}
          />
        </div>
        <div className="fg">
          <label className="flabel">Teléfono</label>
          <input
            type="tel"
            placeholder="+1 555 000 0000"
            value={client.phone}
            onChange={handleChange("phone")}
          />
        </div>
      </div>
      <div className="fg">
        <label className="flabel">Válida hasta</label>
        <input
          type="date"
          value={validUntil}
          onChange={(e) => onValidChange(e.target.value)}
        />
      </div>
    </FormSection>
  );
}
