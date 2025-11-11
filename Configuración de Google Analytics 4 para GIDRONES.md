# Configuración de Google Analytics 4 para GIDRONES

Este documento explica cómo configurar Google Analytics 4 para rastrear eventos clave en tu landing page de GIDRONES.

## Paso 1: Crear una propiedad en Google Analytics 4

1. Ve a [https://analytics.google.com/](https://analytics.google.com/)
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **"Crear"** (o **"Create"** si está en inglés)
4. Selecciona **"Propiedad"** (Property)
5. Completa los datos:
   - **Nombre de la propiedad:** "GIDRONES Landing Page" (o el nombre que prefieras)
   - **Zona horaria:** España (GMT+1)
   - **Moneda:** EUR (Euros)
6. Haz clic en **"Siguiente"** (Next)

## Paso 2: Crear un flujo de datos web

1. En la sección **"Dígitos de datos"** (Data Streams), selecciona **"Web"**
2. Completa los datos:
   - **URL del sitio web:** `https://gidrones.es` (o tu dominio)
   - **Nombre del flujo:** "GIDRONES Website"
3. Haz clic en **"Crear flujo"** (Create stream)

## Paso 3: Obtener tu Measurement ID

1. Después de crear el flujo, verás tu **Measurement ID** (formato: `G-XXXXXXXXXX`)
2. **Copia este ID** - lo necesitarás en el siguiente paso

## Paso 4: Configurar el Measurement ID en el proyecto

1. Abre el archivo: `client/src/config/analytics.ts`
2. Reemplaza el valor de `GA4_MEASUREMENT_ID`:

```typescript
export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Reemplaza con tu ID
```

### Ejemplo:
```typescript
export const GA4_MEASUREMENT_ID = "G-ABC123DEF456"; // Tu ID real
```

3. Guarda el archivo

## Eventos que se rastrean automáticamente

Una vez configurado, la landing page rastreará automáticamente estos eventos:

### 1. **form_submit** - Envío de formulario de contacto
- **Cuándo se activa:** Cuando un usuario envía el formulario de solicitud de presupuesto
- **Parámetros:**
  - `form_name`: "contact_form"
  - `service_type`: El tipo de servicio seleccionado (audiovisual, inspección, etc.)
  - `timestamp`: Fecha y hora del evento

### 2. **whatsapp_click** - Clic en el botón de WhatsApp
- **Cuándo se activa:** Cuando un usuario hace clic en el widget de WhatsApp
- **Parámetros:**
  - `timestamp`: Fecha y hora del evento

### 3. **cta_click** - Clic en botones CTA (Call To Action)
- **Cuándo se activa:** Cuando un usuario hace clic en botones principales como "Solicita presupuesto"
- **Parámetros:**
  - `cta_name`: Nombre del botón
  - `cta_location`: Ubicación del botón (ej: "hero", "footer")
  - `timestamp`: Fecha y hora del evento

### 4. **section_view** - Visualización de secciones
- **Cuándo se activa:** Cuando un usuario navega a diferentes secciones
- **Parámetros:**
  - `section_name`: Nombre de la sección
  - `timestamp`: Fecha y hora del evento

## Paso 5: Verificar que funciona

1. Abre tu landing page en el navegador
2. Abre la consola del navegador (F12)
3. Completa el formulario de contacto y envíalo
4. Haz clic en el botón de WhatsApp
5. Ve a Google Analytics y espera 1-2 minutos
6. En **"Tiempo real"** (Real-time) deberías ver los eventos registrados

### Cómo acceder a Tiempo Real en Google Analytics:
1. Ve a tu propiedad en Google Analytics
2. En el menú lateral, ve a **"Reportes"** (Reports)
3. Selecciona **"Tiempo real"** (Real-time)
4. Deberías ver los eventos que se están generando

## Paso 6: Crear reportes personalizados

### Para ver envíos de formulario:
1. Ve a **"Reportes"** > **"Eventos"** (Reports > Events)
2. Busca el evento `form_submit`
3. Verás cuántos formularios se han enviado y qué servicios se solicitaron más

### Para ver clics en WhatsApp:
1. Ve a **"Reportes"** > **"Eventos"**
2. Busca el evento `whatsapp_click`
3. Verás cuántas personas han hecho clic en el botón de WhatsApp

### Para ver clics en CTAs:
1. Ve a **"Reportes"** > **"Eventos"**
2. Busca el evento `cta_click`
3. Verás qué botones generan más clics

## Métricas clave para monitorear

| Métrica | Qué indica | Objetivo |
|---------|-----------|----------|
| **form_submit** | Solicitudes de presupuesto | Aumentar conversiones |
| **whatsapp_click** | Consultas por WhatsApp | Medir interés inmediato |
| **cta_click** | Clics en botones principales | Optimizar ubicación de CTAs |
| **Tasa de conversión** | Visitantes que convierten | Mejorar UX y mensajería |

## Solución de problemas

### No veo eventos en Google Analytics

1. **Espera 1-2 minutos** - Los eventos pueden tardar en aparecer
2. **Verifica el Measurement ID** - Asegúrate de que sea correcto en `analytics.ts`
3. **Abre la consola del navegador** (F12) - Busca mensajes de error
4. **Limpia el caché** - A veces el navegador cachea versiones antiguas

### Los eventos no se registran correctamente

1. **Verifica que GA4_MEASUREMENT_ID no sea "G-XXXXXXXXXX"** - Debe ser tu ID real
2. **Comprueba la conexión a internet**
3. **Revisa que no haya bloqueadores de anuncios** - Algunos bloqueadores pueden interferir

### Veo eventos pero con datos incompletos

1. **Verifica que los parámetros se estén pasando correctamente**
2. **Revisa la consola del navegador** para ver si hay errores
3. **Contacta al soporte de Google Analytics** si el problema persiste

## Próximos pasos

Una vez que Google Analytics esté funcionando, puedes:

1. **Crear objetivos (Goals)** - Definir qué acciones son conversiones
2. **Configurar alertas** - Recibir notificaciones cuando ocurran eventos importantes
3. **Crear segmentos** - Analizar el comportamiento de diferentes grupos de usuarios
4. **Exportar datos** - Descargar reportes para análisis más profundo

## Recursos útiles

- [Documentación oficial de Google Analytics 4](https://support.google.com/analytics/answer/10089681)
- [Guía de eventos en GA4](https://support.google.com/analytics/answer/9322688)
- [Centro de ayuda de Google Analytics](https://support.google.com/analytics)

---

**¡Listo!** Una vez configurado, tendrás visibilidad completa sobre cómo los visitantes interactúan con tu landing page.
