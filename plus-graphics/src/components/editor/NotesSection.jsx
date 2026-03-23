import React from "react";
import FormSection from "./FormSection";

export default function NotesSection({ notes, onChange }) {
  return (
    <FormSection icon="📝" title="Notas para el cliente">
      <textarea
        rows="3"
        placeholder="Ej: Incluye 3 revisiones. Entrega estimada: 7 días hábiles."
        value={notes}
        onChange={(e) => onChange(e.target.value)}
      />
    </FormSection>
  );
}
