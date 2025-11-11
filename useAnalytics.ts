import { useCallback } from "react";
import ReactGA from "react-ga4";
import { GA4_MEASUREMENT_ID } from "@/config/analytics";

// Hook personalizado para rastrear eventos de Google Analytics 4
export function useAnalytics() {
  // Inicializar Google Analytics 4 (solo se ejecuta una vez)
  const initializeGA = useCallback(() => {
    if (GA4_MEASUREMENT_ID && GA4_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
      ReactGA.initialize(GA4_MEASUREMENT_ID);
    }
  }, []);

  // Rastrear evento personalizado
  const trackEvent = useCallback(
    (eventName: string, eventParams?: Record<string, any>) => {
      if (GA4_MEASUREMENT_ID && GA4_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
        ReactGA.event(eventName, eventParams);
      }
    },
    []
  );

  // Rastrear vista de página
  const trackPageView = useCallback((pageName: string) => {
    if (GA4_MEASUREMENT_ID && GA4_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
      ReactGA.send({
        hitType: "pageview",
        page: pageName,
      });
    }
  }, []);

  // Rastrear envío de formulario
  const trackFormSubmit = useCallback(
    (formName: string, serviceType?: string) => {
      trackEvent("form_submit", {
        form_name: formName,
        service_type: serviceType,
        timestamp: new Date().toISOString(),
      });
    },
    [trackEvent]
  );

  // Rastrear clic en WhatsApp
  const trackWhatsAppClick = useCallback(() => {
    trackEvent("whatsapp_click", {
      timestamp: new Date().toISOString(),
    });
  }, [trackEvent]);

  // Rastrear clic en CTA
  const trackCTAClick = useCallback((ctaName: string, ctaLocation?: string) => {
    trackEvent("cta_click", {
      cta_name: ctaName,
      cta_location: ctaLocation,
      timestamp: new Date().toISOString(),
    });
  }, [trackEvent]);

  // Rastrear vista de sección
  const trackSectionView = useCallback((sectionName: string) => {
    trackEvent("section_view", {
      section_name: sectionName,
      timestamp: new Date().toISOString(),
    });
  }, [trackEvent]);

  return {
    initializeGA,
    trackEvent,
    trackPageView,
    trackFormSubmit,
    trackWhatsAppClick,
    trackCTAClick,
    trackSectionView,
  };
}
