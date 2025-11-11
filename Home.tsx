import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "@/config/emailjs";
import Navigation from "@/components/Navigation";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Camera, 
  Building2, 
  Sprout, 
  Map, 
  GraduationCap, 
  CheckCircle2,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import { toast } from "sonner";
import { useAnalytics } from "@/hooks/useAnalytics";
import NewsletterForm from "@/components/NewsletterForm";

export default function Home() {
  const { initializeGA, trackFormSubmit, trackCTAClick } = useAnalytics();
  
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    servicio: "",
    comentarios: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Inicializar Google Analytics 4 al montar el componente
  useEffect(() => {
    initializeGA();
  }, [initializeGA]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Preparar los parámetros del template
      const templateParams = {
        from_name: formData.nombre,
        from_email: formData.email,
        phone: formData.telefono,
        company: formData.empresa || "No especificada",
        service: formData.servicio,
        message: formData.comentarios || "Sin comentarios adicionales",
      };

      // Enviar email usando EmailJS
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      toast.success("¡Solicitud enviada correctamente! Te contactaremos pronto.");
      
      // Rastrear evento de envío de formulario
      trackFormSubmit("contact_form", formData.servicio);
      
      // Limpiar formulario
      setFormData({
        nombre: "",
        empresa: "",
        email: "",
        telefono: "",
        servicio: "",
        comentarios: "",
      });
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      toast.error(
        "Hubo un error al enviar tu solicitud. Por favor, inténtalo de nuevo o contáctanos directamente por teléfono."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <WhatsAppWidget phoneNumber="636046035" message="Hola GIDRONES, me gustaría solicitar información sobre vuestros servicios de drones." />

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/hero-drone.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
        <div className="container relative z-10 text-center md:text-left">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Todo con drones a tu alcance
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              <span className="text-accent font-semibold">Eficacia. Precisión. Rapidez.</span>
              <br />
              Gipuzkoa Drones gestiona permisos, realiza inspecciones, audiovisuales y formaciones.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => {
                  trackCTAClick("solicita_presupuesto", "hero");
                  scrollToSection("contacto");
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
              >
                Solicita presupuesto
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  trackCTAClick("infórmate_sin_compromiso", "hero");
                  scrollToSection("servicios");
                }}
                className="text-lg px-8 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Infórmate sin compromiso
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">¿Quiénes somos?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
                  Somos <span className="text-primary font-semibold">Gipuzkoa Drones</span>, con base en Gipuzkoa,
              expertos certificados (<span className="text-accent">A1/A3, A2, STS-ES-01</span>) que 
              operamos con rapidez y trato cercano. No I+D, pero sí acción directa: 
              <span className="font-semibold"> tú pides, nosotros volamos, tú obtienes resultados.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Problema que Resolvemos */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">El problema que resolvemos</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  En muchos proyectos enfrentas: <span className="text-destructive font-semibold">permisos complejos, 
                  largas esperas, medios costosos y falta de flexibilidad</span>. Los métodos tradicionales 
                  requieren grúas, andamios y semanas de planificación.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  En <span className="text-primary font-semibold">Gipuzkoa Drones</span> te liberamos de la espera 
                  de grúas, andamios y permisos que tardan. Obtienes resultados rápidos, precisos y económicos.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg border border-border">
                <h3 className="text-2xl font-bold mb-6 text-accent">Estadísticas comprobadas:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Las inspecciones con drones <span className="text-primary font-semibold">reducen el tiempo 
                      a un tercio</span> comparado con métodos convencionales
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="text-primary font-semibold">Costes reducidos hasta un 40-55%</span> en 
                      ciertos contextos de inspección y cartografía
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Mayor seguridad al <span className="text-primary font-semibold">eliminar riesgos</span> de 
                      trabajos en altura
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Servicios */}
      <section id="servicios" className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Nuestros servicios</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Audiovisuales */}
            <Card className="bg-background border-border hover:border-primary transition-all duration-300 group">
              <CardHeader>
                <div className="mb-4 relative h-48 overflow-hidden rounded-lg">
                  <img
                    src="/audiovisual-service.jpg"
                    alt="Audiovisuales con drones"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <Camera className="text-primary" size={28} />
                  <CardTitle>Audiovisuales con drones</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Vídeos y fotografía aérea para eventos, empresas y promocionales. Captura perspectivas 
                  únicas que destacan tu proyecto.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Inspecciones */}
            <Card className="bg-background border-border hover:border-primary transition-all duration-300 group">
              <CardHeader>
                <div className="mb-4 relative h-48 overflow-hidden rounded-lg">
                  <img
                    src="/construction-inspection.jpg"
                    alt="Inspecciones en construcción"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="text-primary" size={28} />
                  <CardTitle>Inspecciones en construcción</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Vuelo de drone para seguimiento de obra, inspección técnica y fotogrametría. 
                  Documentación precisa y segura.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Servicio Agro */}
            <Card className="bg-background border-border hover:border-primary transition-all duration-300 group">
              <CardHeader>
                <div className="mb-4 relative h-48 overflow-hidden rounded-lg">
                  <img
                    src="/agriculture-service.jpg"
                    alt="Servicio agro"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <Sprout className="text-primary" size={28} />
                  <CardTitle>Servicio agro</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Mapeo aéreo, ortofotos, seguimiento de cultivos y agricultura de precisión. 
                  Optimiza tu producción agrícola.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Fotogrametría */}
            <Card className="bg-background border-border hover:border-primary transition-all duration-300 group">
              <CardHeader>
                <div className="mb-4 relative h-48 overflow-hidden rounded-lg">
                  <img
                    src="/photogrammetry-service.jpg"
                    alt="Fotogrametría y cartografía"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <Map className="text-primary" size={28} />
                  <CardTitle>Fotogrametría y cartografía</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Mapeado detallado, modelos 3D y cálculo de volúmenes de tierra. 
                  Datos precisos para tus proyectos.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Permisos y Formación */}
            <Card className="bg-background border-border hover:border-primary transition-all duration-300 group md:col-span-2 lg:col-span-1">
              <CardHeader>
                <div className="mb-4 relative h-48 overflow-hidden rounded-lg">
                  <img
                    src="/permits-training.jpg"
                    alt="Permisos y formación"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="text-primary" size={28} />
                  <CardTitle>Permisos y formación</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Gestión integral de permisos A1/A3, A2, STS-ES-01. Formación FPV hasta STS-01 
                  y manejo profesional.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">¿Por qué elegirnos?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Certificaciones completas</h3>
              <p className="text-muted-foreground">
                Certificados A1/A3, A2, STS-ES-01. Gestión de permisos incluida, 
                eliminamos el dolor de cabeza burocrático.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Trato cercano y rápido</h3>
              <p className="text-muted-foreground">
                Respuesta ágil, comunicación directa y ejecución eficaz. 
                Tu proyecto es nuestra prioridad.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Precios transparentes</h3>
              <p className="text-muted-foreground">
                Sin sorpresas. Desde 150€ por gestión de permisos, 
                audiovisuales desde 450€. Todo claro desde el inicio.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Resultados medibles</h3>
              <p className="text-muted-foreground">
                Ahorro de tiempo y recursos gracias a la tecnología drone. 
                Datos precisos y documentación completa.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Base local en Gipuzkoa</h3>
              <p className="text-muted-foreground">
                Conocimiento del terreno, normativa local y logística ágil. 
                Operamos en toda España y Europa.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-3">Experiencia demostrada</h3>
              <p className="text-muted-foreground">
                Trabajamos con clientes como EH HEGAN. 
                Proyectos exitosos que avalan nuestra calidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Caso de Éxito */}
      <section className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Caso de éxito</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative h-80 overflow-hidden rounded-lg">
                <img
                  src="/case-study.jpg"
                  alt="Proyecto EH HEGAN"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="mb-6">
                  <h3 className="text-3xl font-bold mb-2">EH HEGAN</h3>
                  <p className="text-accent text-lg">Agencia Vasca de Desarrollo Empresarial</p>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Colaboramos con EH HEGAN en proyectos de inspección y documentación aérea 
                  de instalaciones industriales. Gestionamos todos los permisos necesarios 
                  y realizamos vuelos de drone para inspección técnica y seguimiento de obra.
                </p>
                <div className="bg-background p-6 rounded-lg border border-border">
                  <p className="text-muted-foreground italic">
                    "Trabajamos con Gipuzkoa Drones para la documentación aérea de nuestras instalaciones. 
                    Su profesionalidad, rapidez en la gestión de permisos y calidad de resultados 
                    superaron nuestras expectativas."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifas */}
      <section id="tarifas" className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Tarifas transparentes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Gestión de permisos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">150€</span>
                  <span className="text-muted-foreground ml-2">desde</span>
                </div>
                <p className="text-muted-foreground">
                  Tramitación completa de permisos A1/A3, A2 o STS-ES-01
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Audiovisuales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">450€</span>
                  <span className="text-muted-foreground ml-2">desde</span>
                </div>
                <p className="text-muted-foreground">
                  Media jornada de grabación. Precios a convenir según proyecto
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Servicio agro</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-primary">Precio/ha</span>
                </div>
                <p className="text-muted-foreground">
                  Mapeo y análisis por hectárea. Contacta para presupuesto personalizado
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Fotogrametría</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-primary">A convenir</span>
                </div>
                <p className="text-muted-foreground">
                  Modelos 3D y cartografía según complejidad del proyecto
                </p>
              </CardContent>
            </Card>
          </div>
          <p className="text-center text-muted-foreground mt-8">
            * Todos los precios sin IVA. Desplazamientos a concretar según ubicación.
          </p>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="py-20 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Solicita tu presupuesto</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Formulario */}
              <Card className="bg-background border-border">
                <CardHeader>
                  <CardTitle>Formulario de contacto</CardTitle>
                  <CardDescription>
                    Completa el formulario y te contactaremos en menos de 24 horas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="nombre">Nombre *</Label>
                      <Input
                        id="nombre"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="empresa">Empresa</Label>
                      <Input
                        id="empresa"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="telefono">Teléfono *</Label>
                      <Input
                        id="telefono"
                        type="tel"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="servicio">Tipo de servicio *</Label>
                      <Select
                        value={formData.servicio}
                        onValueChange={(value) => setFormData({ ...formData, servicio: value })}
                        required
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Selecciona un servicio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="audiovisual">Audiovisual</SelectItem>
                          <SelectItem value="inspeccion">Inspección</SelectItem>
                          <SelectItem value="agro">Servicio Agro</SelectItem>
                          <SelectItem value="fotogrametria">Fotogrametría</SelectItem>
                          <SelectItem value="permisos">Permisos</SelectItem>
                          <SelectItem value="formacion">Formación</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="comentarios">Comentarios</Label>
                      <Textarea
                        id="comentarios"
                        rows={4}
                        value={formData.comentarios}
                        onChange={(e) => setFormData({ ...formData, comentarios: e.target.value })}
                        className="bg-background"
                        placeholder="Cuéntanos sobre tu proyecto..."
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Enviando...
                        </>
                      ) : (
                        "Enviar solicitud"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Información de contacto */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Información de contacto</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="text-primary mt-1" size={20} />
                      <div>
                        <p className="font-semibold">Teléfono</p>
                        <a href="tel:636046035" className="text-muted-foreground hover:text-primary">
                          636 046 035
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="text-primary mt-1" size={20} />
                      <div>
                        <p className="font-semibold">Email</p>
                        <a href="mailto:info@gidrones.es" className="text-muted-foreground hover:text-primary">
                          info@gidrones.es
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="text-primary mt-1" size={20} />
                      <div>
                        <p className="font-semibold">Ubicación</p>
                        <p className="text-muted-foreground">Gipuzkoa, Euskadi, España</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-background p-6 rounded-lg border border-border">
                  <h4 className="text-xl font-semibold mb-4">Horario de atención</h4>
                  <p className="text-muted-foreground mb-2">Lunes a Viernes: 9:00 - 18:00</p>
                  <p className="text-muted-foreground">Sábados: 10:00 - 14:00</p>
                </div>

                <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                  <h4 className="text-xl font-semibold mb-2 text-primary">Respuesta rápida</h4>
                  <p className="text-muted-foreground">
                    Nos comprometemos a responder todas las consultas en menos de 24 horas laborables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Preguntas frecuentes</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿En qué zonas operan?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Operamos principalmente en Gipuzkoa y toda Euskadi, pero también realizamos servicios 
                  en Navarra y el resto de España. Nuestro conocimiento local nos permite gestionar 
                  permisos de forma más ágil en el País Vasco.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿Qué plazos manejan para permisos?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Los plazos dependen de la comunidad autónoma o ayuntamiento donde realices el vuelo. 
                  Nosotros no podemos acelerar estos procesos, ya que están sujetos a los tiempos de 
                  respuesta de las autoridades. Siempre te informamos del plazo estimado antes de iniciar 
                  la gestión y te mantenemos actualizado del estado de tu solicitud.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿Cuál es la normativa aplicable?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Operamos bajo la normativa europea EASA y española de AESA. Contamos con 
                  certificaciones A1/A3 (categoría abierta), A2 (categoría específica) y STS-ES-01 
                  (escenario estándar para vuelos sobre personas). Todos nuestros pilotos están 
                  certificados y registrados oficialmente.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿Cómo se factura el servicio?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Emitimos factura como autónomo (DNI: 72508592-B). Los precios publicados no incluyen 
                  IVA. Para servicios de jornada completa, solicitamos un 50% de anticipo y el resto 
                  a la entrega. Los desplazamientos se facturan aparte según distancia. Aceptamos 
                  transferencia bancaria y Bizum.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿Se desplazan fuera de Gipuzkoa?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sí, operamos en toda España y Europa. Tenemos capacidad de desplazamiento en todo el 
                  territorio. Para servicios fuera de Gipuzkoa, incluimos los gastos de transporte en el 
                  presupuesto. Contamos con experiencia trabajando en diversas comunidades autónomas y 
                  conocemos los procedimientos de cada región.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  ¿Qué incluye el servicio audiovisual?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  El servicio audiovisual incluye: planificación del vuelo, gestión de permisos si 
                  es necesario, grabación con drones profesionales 4K, edición básica del material, 
                  corrección de color y entrega en formato digital. Si necesitas edición avanzada 
                  o motion graphics, lo incluimos con un coste adicional.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-background to-card border-t border-border">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Gipuzkoa Drones</h3>
              <p className="text-muted-foreground mb-4">
                Servicios profesionales de drones en Gipuzkoa, España.
              </p>
              <p className="text-sm text-muted-foreground">
                DNI: 72508592-B<br />
                Operador autónomo certificado
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Audiovisuales</li>
                <li>Inspecciones</li>
                <li>Servicio Agro</li>
                <li>Fotogrametría</li>
                <li>Permisos y Formación</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Tel: 636 046 035</li>
                <li>Email: info@gidrones.es</li>
                <li>Gipuzkoa, Euskadi</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Gipuzkoa Drones. Todos los derechos reservados.</p>
            <div className="mt-2 space-x-4">
              <button className="hover:text-primary transition-colors">Aviso Legal</button>
              <button className="hover:text-primary transition-colors">Política de Privacidad</button>
              <button className="hover:text-primary transition-colors">Cookies</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
