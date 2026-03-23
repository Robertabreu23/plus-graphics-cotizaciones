import React from "react";

export default function FormSection({ icon, title, badge, children }) {
  return (
    <div className="fsec">
      <div className="fsec-head">
        <div className="fsec-icon">{icon}</div>
        <div className="fsec-title">{title}</div>
        {badge && (
          <span style={{ fontSize: "11px", color: "var(--pg-faint)" }}>
            {badge}
          </span>
        )}
      </div>
      <div className="fsec-body">{children}</div>
    </div>
  );
}
