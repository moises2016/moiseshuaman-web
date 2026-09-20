# Moises Huaman | Landing Page para CRM de WhatsApp & Verificación Meta

Este proyecto contiene la landing page oficial, optimizada para la verificación de empresa y aplicación en **Meta for Developers (Facebook & WhatsApp Business API)** para el dominio **moiseshuaman.com**.

Todos los datos legales han sido homologados directamente con la **Ficha RUC (SUNAT Perú)** de **HUAMAN GARCIA MOISES**.

---

## 📁 Estructura del Proyecto

- `index.html`: Landing page principal con presentación del CRM de WhatsApp, bandeja multi-agente, automatización y ficha de verificación legal visible.
- `privacidad.html`: **Política de Privacidad** (Exigida por Meta for Developers y WhatsApp Cloud API).
- `terminos.html`: **Términos y Condiciones del Servicio** (Exigido por Meta).
- `eliminacion-datos.html`: **Instrucciones para la Eliminación de Datos de Usuario** (Requisito obligatorio de Meta).
- `css/styles.css`: Sistema de diseño moderno, tema oscuro profesional, responsivo y de carga ultrarrápida.
- `js/main.js`: Lógica interactiva para menú móvil, simulación en vivo del chat y actualización dinámica de año.
- `vercel.json`: Soporte nativo para URLs limpias (permite acceder como `/privacidad` o `/privacidad.html`) y encabezados de seguridad.

---

## 🚀 Paso 1: Subir a GitHub

Abre tu terminal en la carpeta del proyecto y ejecuta los siguientes comandos:

```bash
# 1. Asegúrate de estar en la carpeta del proyecto
cd "/Users/user/pg web MOISES HUAMAN"

# 2. Inicializar repositorio Git (si no lo has hecho)
git init

# 3. Agregar todos los archivos y realizar el commit inicial
git add .
git commit -m "feat: landing page y paginas legales para verificacion de meta y vercel"

# 4. Cambiar a rama principal
git branch -M main

# 5. Conectar con tu repositorio de GitHub (reemplaza con tu enlace de GitHub)
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

# 6. Subir los archivos a GitHub
git push -u origin main
```

---

## 🌐 Paso 2: Desplegar en Vercel

1. Ingresa a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en el botón **"Add New..."** -> **"Project"**.
3. Selecciona el repositorio de GitHub que acabas de subir.
4. En **Framework Preset**, déjalo en **"Other"** (es un proyecto estático sin build steps).
5. Haz clic en **"Deploy"**. En menos de 15 segundos tu sitio estará en línea.

### Asignar tu dominio `moiseshuaman.com`:
1. En tu proyecto de Vercel, ve a **Settings** -> **Domains**.
2. Escribe `moiseshuaman.com` y presiona **Add**.
3. Vercel te mostrará los registros DNS (usualmente un registro `A` apuntando a `76.76.21.21` o un `CNAME` para `www`).
4. Configura esos registros en tu proveedor de dominio (Namecheap, GoDaddy, Cloudflare, etc.). Vercel emitirá automáticamente tu certificado SSL HTTPS gratuito.

---

## 🛡️ Paso 3: Configuración en Meta for Developers (Facebook)

Cuando configures tu App en el panel de **Meta for Developers**:

### 1. En "Configuración de la app" -> "Básica" (App Settings -> Basic):
- **Dominio de la app:** `moiseshuaman.com`
- **URL de la Política de Privacidad:** `https://moiseshuaman.com/privacidad.html` (o `https://moiseshuaman.com/privacidad`)
- **URL de las Condiciones del Servicio:** `https://moiseshuaman.com/terminos.html` (o `https://moiseshuaman.com/terminos`)
- **Eliminación de datos de usuario:** Selecciona *"URL con instrucciones para la eliminación de datos"* e ingresa:
  `https://moiseshuaman.com/eliminacion-datos.html` (o `https://moiseshuaman.com/eliminacion-datos`)
- **Categoría:** Mensajería / Negocios y páginas.

### 2. En la Verificación del Negocio (Business Verification):
Ingresa exactamente los datos de tu Ficha RUC (que coinciden con la landing page y el pie de página):
- **Nombre Legal del Negocio:** `HUAMAN GARCIA MOISES`
- **Identificación fiscal (RUC):** `10731218825`
- **Dirección:** `CAS. YUMBE, El Carmen de la Frontera, Huancabamba, Piura`
- **Teléfono:** `+51 920 524 513`
- **Correo Electrónico:** `moishuga2016@gmail.com`
