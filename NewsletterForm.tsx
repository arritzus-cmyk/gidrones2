import { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "@/config/emailjs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Mail, CheckCircle2 } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";

interface NewsletterFormProps {
  variant?: "default" | "compact" | "dark";
  showTitle?: boolean;
  showDescription?: boolean;
}

export default function NewsletterForm({
  variant = "default",
  showTitle = true,
  showDescription = true,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { trackEvent } = useAnalytics();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar email
    if (!email.trim()) {
      toast.error("Por favor ingresa tu correo electrónico");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Por favor ingresa un correo válido");
      return;
    }

    setIsLoading(true);

    try {
      // Enviar email de confirmación usando EmailJS
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: "Suscriptor Newsletter",
          from_email: email,
          phone: "N/A",
          company: "N/A",
          service: "Newsletter Subscription",
          message: `Nueva suscripción al boletín: ${email}`,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      // Rastrear evento
      trackEvent("newsletter_signup", {
        email: email,
        timestamp: new Date().toISOString(),
      });

      // Mostrar éxito
      setIsSuccess(true);
      setEmail("");
      toast.success("¡Suscripción confirmada! Revisa tu correo.");

      // Resetear después de 3 segundos
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Error al suscribirse:", error);
      toast.error(
        "Hubo un error al procesar tu suscripción. Por favor intenta más tarde."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Estilos según variante
  const containerClass = {
    default: "bg-card border border-border rounded-lg p-8",
    compact: "bg-transparent",
    dark: "bg-gradient-to-r from-card to-background border border-border rounded-lg p-8",
  }[variant];

  const titleClass = {
    default: "text-2xl font-bold mb-2",
    compact: "text-lg font-bold mb-2",
    dark: "text-2xl font-bold mb-2",
  }[variant];

  return (
    <div className={containerClass}>
      {showTitle && (
        <h3 className={titleClass}>
          {isSuccess ? "¡Gracias por suscribirte!" : "Suscríbete a nuestro boletín"}
        </h3>
      )}

      {showDescription && !isSuccess && (
        <p className="text-muted-foreground mb-6">
          Recibe artículos, tendencias y consejos sobre drones directamente en tu correo.
        </p>
      )}

      {isSuccess ? (
        <div className="flex items-center gap-3 text-green-500 py-4">
          <CheckCircle2 size={24} />
          <div>
            <p className="font-semibold">Suscripción exitosa</p>
            <p className="text-sm text-muted-foreground">
              Revisa tu correo para confirmar la suscripción
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="pl-10"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {isLoading ? "Suscribiendo..." : "Suscribirse"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            No compartimos tu correo. Puedes darte de baja en cualquier momento.
          </p>
        </form>
      )}
    </div>
  );
}
