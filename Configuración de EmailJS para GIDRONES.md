# Configuración de EmailJS para GIDRONES

Este documento explica cómo configurar EmailJS para recibir las solicitudes de presupuesto del formulario de contacto directamente en tu correo electrónico.

## Paso 1: Crear cuenta en EmailJS

1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Haz clic en **"Sign Up"** (Registrarse)
3. Crea una cuenta con tu email (puedes usar tu cuenta de Google)
4. Verifica tu email haciendo clic en el enlace que te enviarán

## Paso 2: Conectar tu servicio de email

1. Una vez dentro del dashboard, ve a **"Email Services"** en el menú lateral
2. Haz clic en **"Add New Service"**
3. Selecciona tu proveedor de email:
   - **Gmail** (recomendado si usas Gmail)
   - **Outlook/Hotmail**
   - **Yahoo**
   - O cualquier otro servicio SMTP
4. Sigue las instrucciones para conectar tu cuenta:
   - Para Gmail: Autoriza el acceso a tu cuenta
   - Para otros: Introduce tus credenciales SMTP
5. Guarda el **Service ID** que aparece (ejemplo: `service_abc123`)

## Paso 3: Crear el template de email

1. Ve a **"Email Templates"** en el menú lateral
2. Haz clic en **"Create New Template"**
3. Configura el template con estos datos:

### Configuración del Template:

**From Name (Nombre del remitente):**
```
{{from_name}}
```

**From Email (Email del remitente):**
```
{{from_email}}
```

**To Email (Tu email donde recibirás las solicitudes):**
```
info@rogueflyer.com
```
*(O el email que prefieras usar)*

**Subject (Asunto del email):**
```
Nueva solicitud de presupuesto - {{from_name}}
```

**Content (Contenido del email):**
```html
<h2>Nueva solicitud de presupuesto desde gidrones.es</h2>

<table style="border-collapse: collapse; width: 100%; max-width: 600px;">
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; background-color: #f5f5f5;"><strong>Nombre:</strong></td>
    <td style="padding: 10px; border: 1px solid #ddd;">{{from_name}}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; background-color: #f5f5f5;"><strong>Email:</strong></td>
    <td style="padding: 10px; border: 1px solid #ddd;">{{from_email}}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; background-color: #f5f5f5;"><strong>Teléfono:</strong></td>
    <td style="padding: 10px; border: 1px solid #ddd;">{{phone}}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; background-color: #f5f5f5;"><strong>Empresa:</strong></td>
    <td style="padding: 10px; border: 1px solid #ddd;">{{company}}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; background-color: #f5f5f5;"><strong>Servicio solicitado:</strong></td>
    <td style="padding: 10px; border: 1px solid #ddd;">{{service}}</td>
  </tr>
</table>

<h3 style="margin-top: 20px;">Comentarios:</h3>
<p style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #4CAF50;">
  {{message}}
</p>

<hr style="margin-top: 30px; border: none; border-top: 1px solid #ddd;">
<p style="color: #666; font-size: 12px;">
  <em>Este mensaje fue enviado desde el formulario de contacto de gidrones.es</em>
</p>
```

4. Haz clic en **"Save"** (Guardar)
5. Guarda el **Template ID** que aparece (ejemplo: `template_xyz789`)

## Paso 4: Obtener tu Public Key

1. Ve a **"Account"** en el menú lateral
2. Busca la sección **"General"**
3. Copia tu **Public Key** (ejemplo: `AbCdEfGhIjKlMnOp`)

## Paso 5: Configurar las credenciales en el proyecto

1. Abre el archivo: `client/src/config/emailjs.ts`
2. Reemplaza los valores con tus credenciales:

```typescript
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: "TU_PUBLIC_KEY_AQUI",      // ← Pega tu Public Key
  SERVICE_ID: "TU_SERVICE_ID_AQUI",      // ← Pega tu Service ID
  TEMPLATE_ID: "TU_TEMPLATE_ID_AQUI",    // ← Pega tu Template ID
};
```

### Ejemplo con valores reales:
```typescript
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: "AbCdEfGhIjKlMnOp",
  SERVICE_ID: "service_abc123",
  TEMPLATE_ID: "template_xyz789",
};
```

3. Guarda el archivo

## Paso 6: Probar el formulario

1. Asegúrate de que el servidor de desarrollo esté corriendo
2. Ve a la sección de contacto en tu landing page
3. Completa el formulario con datos de prueba
4. Haz clic en **"Enviar solicitud"**
5. Deberías ver un mensaje de éxito
6. Revisa tu bandeja de entrada (y spam) para verificar que recibiste el email

## Límites del plan gratuito de EmailJS

- **200 emails por mes** (gratis)
- Si necesitas más, puedes actualizar a un plan de pago desde $7/mes

## Solución de problemas

### No recibo los emails

1. **Verifica que el Service esté activo** en EmailJS
2. **Revisa tu carpeta de spam**
3. **Comprueba que las credenciales estén correctamente configuradas** en `emailjs.ts`
4. **Verifica que el email de destino sea correcto** en el template

### Error al enviar el formulario

1. **Abre la consola del navegador** (F12) y busca mensajes de error
2. **Verifica que las credenciales no tengan espacios extra**
3. **Asegúrate de que el Service ID, Template ID y Public Key sean correctos**

### El formulario se queda "Enviando..."

1. **Revisa tu conexión a internet**
2. **Verifica que EmailJS no esté caído** (poco común)
3. **Comprueba la consola del navegador** para ver el error específico

## Contacto de soporte

Si tienes problemas con la configuración, puedes:
- Consultar la documentación oficial: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Contactar al soporte de EmailJS desde su dashboard

---

**¡Listo!** Una vez configurado, recibirás automáticamente todas las solicitudes de presupuesto en tu email.
