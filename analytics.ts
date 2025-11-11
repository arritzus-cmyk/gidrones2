// Google Analytics 4 Configuration
// Para configurar Google Analytics 4, sigue estos pasos:
// 1. Ve a https://analytics.google.com/
// 2. Crea una nueva propiedad o usa una existente
// 3. Ve a "Admin" > "Data Streams" y selecciona tu sitio web
// 4. Copia el "Measurement ID" (formato: G-XXXXXXXXXX)
// 5. Reemplaza el valor a continuación

export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Reemplaza con tu Measurement ID

// Eventos personalizados que rastreamos
export const GA4_EVENTS = {
  // Formulario de contacto
  FORM_SUBMIT: "form_submit",
  FORM_ERROR: "form_error",
  
  // WhatsApp Widget
  WHATSAPP_CLICK: "whatsapp_click",
  
  // Botones CTA
  CTA_CLICK: "cta_click",
  
  // Navegación
  SECTION_VIEW: "section_view",
  
  // Servicios
  SERVICE_VIEW: "service_view",
} as const;

// Parámetros de eventos
export const GA4_EVENT_PARAMS = {
  // Parámetros para form_submit
  FORM_SUBMIT: {
    event_category: "engagement",
    event_label: "contact_form",
  },
  
  // Parámetros para whatsapp_click
  WHATSAPP_CLICK: {
    event_category: "engagement",
    event_label: "whatsapp_widget",
  },
  
  // Parámetros para cta_click
  CTA_CLICK: {
    event_category: "engagement",
    event_label: "cta_button",
  },
} as const;
