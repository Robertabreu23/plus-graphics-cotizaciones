// ════════════════════════════════════════════
//  CONFIG — Plus Graphics
// ════════════════════════════════════════════

export const CONFIG = {
  COMPANY_NAME:          "Plus Graphics",
  COMPANY_EMAIL:         "plusgroupdo@gmail.com",
  COMPANY_PHONE:         "+1 (000) 000-0000",
  COMPANY_WEBSITE:       "plusgraphics.store",
  COMPANY_LOGO_URL:      "",
  PAYPAL_BUTTON_LINK:    "https://www.paypal.com/ncp/payment/SKTMWCHY7K3ML",
  DEFAULT_CURRENCY:      "USD",
  DEFAULT_VALIDITY_DAYS: 15,
  QUOTE_PREFIX:          "PG",
  DEFAULT_TERMS: `• Los archivos fuente (.ai, .psd, .fig) se entregan con el pago completo.
• Las revisiones incluidas son las especificadas en cada servicio.
• Revisiones adicionales se cotizarán por separado.
• Esta cotización tiene validez de 15 días hábiles desde su emisión.
• Los tiempos de entrega corren a partir de la confirmación del primer pago.`,
};

export const DEFAULT_SERVICES = [
  { id: "logo",      name: "Logo / Identidad visual",          description: "Diseño de logotipo profesional con manual de marca básico.",               unit: "proyecto", price: 500,  active: true, contextImage: "", exampleImages: ["","","","",""] },
  { id: "banner",    name: "Banners (Twitch, YouTube, redes)", description: "Banner personalizado para canal o perfil en plataformas digitales.",       unit: "banner",   price: 80,   active: true, contextImage: "", exampleImages: ["","","","",""] },
  { id: "posts",     name: "Posts para redes sociales",        description: "Pack de diseños para publicaciones en Instagram, Facebook u otras.",       unit: "pack",     price: 150,  active: true, contextImage: "", exampleImages: ["","","","",""] },
  { id: "community", name: "Community management",             description: "Gestión mensual de redes sociales: contenido, publicación y seguimiento.", unit: "mes",      price: 350,  active: true, contextImage: "", exampleImages: ["","","","",""] },
  { id: "web",       name: "Diseño web / Landing page",        description: "Diseño visual de página web o landing con entrega en Figma o HTML.",       unit: "proyecto", price: 800,  active: true, contextImage: "", exampleImages: ["","","","",""] },
  { id: "papeleria", name: "Papelería corporativa",            description: "Tarjetas de presentación, hoja membretada, carpeta, uniforme, etc.",       unit: "pack",     price: 250,  active: true, contextImage: "", exampleImages: ["","","","",""] },
];

export const UNIT_OPTIONS = ["proyecto", "mes", "pack", "hora", "banner"];
