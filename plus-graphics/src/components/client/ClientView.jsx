import React, { useState } from "react";
import QuoteDocument from "../editor/QuoteDocument";
import ServicePopup from "../popups/ServicePopup";

export default function ClientView({ quote }) {
  const [popupServiceId, setPopupServiceId] = useState(null);

  return (
    <div id="client-view">
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <QuoteDocument
          quote={quote}
          onOpenServicePopup={setPopupServiceId}
        />
      </div>

      {popupServiceId && (
        <ServicePopup
          serviceId={popupServiceId}
          onClose={() => setPopupServiceId(null)}
        />
      )}
    </div>
  );
}
