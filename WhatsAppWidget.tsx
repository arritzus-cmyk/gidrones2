import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";

interface WhatsAppWidgetProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppWidget({
  phoneNumber = "34636046035", // Número de GIDRONES
  message = "Hola, me gustaría solicitar información sobre vuestros servicios de drones.",
}: WhatsAppWidgetProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const { trackWhatsAppClick } = useAnalytics();

  // Formatear el número de teléfono para WhatsApp (sin espacios ni caracteres especiales)
  const formattedPhone = phoneNumber.replace(/\D/g, "");

  // Crear URL de WhatsApp con mensaje predefinido
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;

  return (
    <>
      {/* Widget flotante de WhatsApp */}
      <div
        className="fixed bottom-6 right-6 z-40"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute bottom-full right-0 mb-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg animate-in fade-in duration-200">
            Contacta con nosotros por WhatsApp
            <div className="absolute top-full right-2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
          </div>
        )}

        {/* Botón principal */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick()}
          className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${
            isHovered
              ? "bg-green-500 shadow-green-500/50"
              : "bg-green-600 hover:bg-green-500"
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          title="Contacta con nosotros por WhatsApp"
        >
          <MessageCircle size={28} className="text-white" />
        </a>

        {/* Pulse de animación */}
        <div className="absolute inset-0 rounded-full bg-green-600 animate-pulse opacity-20"></div>
      </div>

      {/* Versión móvil mejorada */}
      <style>{`
        @media (max-width: 640px) {
          .whatsapp-widget {
            bottom: 80px;
            right: 16px;
          }
        }
      `}</style>
    </>
  );
}
