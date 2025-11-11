// EmailJS Configuration
// Para configurar EmailJS, sigue estos pasos:
// 1. Crea una cuenta en https://www.emailjs.com/
// 2. Verifica tu email
// 3. Ve a "Email Services" y conecta tu servicio de email (Gmail, Outlook, etc.)
// 4. Ve a "Email Templates" y crea un template con estas variables:
//    - {{from_name}} - Nombre del cliente
//    - {{from_email}} - Email del cliente
//    - {{phone}} - Teléfono
//    - {{company}} - Empresa
//    - {{service}} - Tipo de servicio
//    - {{message}} - Comentarios
// 5. Copia tu Service ID, Template ID y Public Key
// 6. Reemplaza los valores a continuación con tus credenciales

export const EMAILJS_CONFIG = {
  // Tu Public Key de EmailJS (Account > General)
  PUBLIC_KEY: "TU_PUBLIC_KEY_AQUI",
  
  // Tu Service ID (Email Services)
  SERVICE_ID: "TU_SERVICE_ID_AQUI",
  
  // Tu Template ID (Email Templates)
  TEMPLATE_ID: "TU_TEMPLATE_ID_AQUI",
};

// Ejemplo de template HTML para EmailJS:
/*
Asunto: Nueva solicitud de presupuesto - {{from_name}}

Cuerpo:
<h2>Nueva solicitud de presupuesto</h2>

<p><strong>Nombre:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Teléfono:</strong> {{phone}}</p>
<p><strong>Empresa:</strong> {{company}}</p>
<p><strong>Servicio solicitado:</strong> {{service}}</p>

<h3>Comentarios:</h3>
<p>{{message}}</p>

<hr>
<p><em>Este mensaje fue enviado desde el formulario de contacto de gidrones.es</em></p>
*/
