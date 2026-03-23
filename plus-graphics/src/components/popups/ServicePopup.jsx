import React, { useState, useEffect, useCallback } from "react";
import { getServices } from "../../utils/storage";

function Lightbox({ url, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <img src={url} alt="Imagen" />
    </div>
  );
}

export default function ServicePopup({ serviceId, onClose }) {
  const [lightboxUrl, setLightboxUrl] = useState(null);
  const svc = getServices().find((s) => s.id === serviceId);

  const handleEsc = useCallback(
    (e) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [handleEsc]);

  if (!svc) return null;

  const examples = svc.exampleImages || [];

  return (
    <>
      <div className="overlay" onClick={onClose}>
        <div className="popup" onClick={(e) => e.stopPropagation()}>
          <div className="popup-head">
            <div>
              <div className="popup-name">{svc.name}</div>
              <div className="popup-desc">{svc.description}</div>
            </div>
            <button className="popup-close" onClick={onClose}>
              ✕
            </button>
          </div>
          <div className="popup-body">
            <div className="popup-stitle">Dónde va tu diseño</div>
            <div className="popup-ctx">
              {svc.contextImage ? (
                <img
                  src={svc.contextImage}
                  alt="Contexto"
                  onError={(e) => {
                    e.target.parentElement.innerHTML =
                      '<div class="img-ph"><span class="ph-icon">⚠️</span><span>No se pudo cargar la imagen.</span></div>';
                  }}
                />
              ) : (
                <div className="img-ph">
                  <span className="ph-icon">📸</span>
                  <span>Imagen de contexto próximamente</span>
                </div>
              )}
            </div>

            <div className="popup-stitle">Ejemplos de nuestro trabajo</div>
            <div className="ex-grid">
              {examples.map((url, i) => (
                <div
                  key={i}
                  className={`ex-thumb ${url ? "click" : ""}`}
                  onClick={() => url && setLightboxUrl(url)}
                >
                  {url ? (
                    <img
                      src={url}
                      alt={`Ej ${i + 1}`}
                      onError={(e) => {
                        e.target.parentElement.classList.remove("click");
                        e.target.parentElement.onclick = null;
                        e.target.outerHTML = '<span class="ex-ph" style="font-size:11px">⚠️</span>';
                      }}
                    />
                  ) : (
                    <span className="ex-ph">+</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {lightboxUrl && (
        <Lightbox url={lightboxUrl} onClose={() => setLightboxUrl(null)} />
      )}
    </>
  );
}
