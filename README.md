# BIMINDS – El de los celulares

Sitio web informativo y promocional desarrollado para **BIMINDS – El de los celulares**, marca personal dedicada a la reparación, diagnóstico y mantenimiento profesional de teléfonos celulares.

---

## 📁 Estructura del proyecto

```text
BIMINDS/
│
├── index.html               # Estructura semántica principal (HTML5)
│
├── css/
│   └── estilos.css          # Estilos personalizados, animaciones y diseño responsivo (CSS3)
│
├── js/
│   ├── configuracion.js     # Archivo centralizado de enlaces, WhatsApp, videos e imágenes
│   └── funciones.js         # Lógica interactiva (WhatsApp, reproducción YouTube, redes, scroll)
│
├── img/
│   ├── logo.png             # Logotipo de BIMINDS en alta resolución
│   ├── portada.jpg          # Fotografía principal del creador en el taller (Sección 1)
│   ├── reparacion.jpg       # Miniatura del video "Cómo trabajamos" (Sección 2)
│   ├── faq-video.jpg        # Miniatura del video "Preguntas frecuentes" (Sección 3)
│   └── celular.jpg          # Fotografía decorativa de módulo de cámaras (Sección 3 - Servicios)
│
└── README.md                # Documentación e instrucciones de configuración
```

---

## ⚙️ Configuración centralizada y estado de datos

Toda la configuración editable del sitio se encuentra centralizada en un único archivo: **`js/configuracion.js`**. No es necesario buscar ni modificar enlaces dentro del archivo HTML.

| Dato / Elemento | Ubicación en `js/configuracion.js` | Valor actual | Estado |
| :--- | :--- | :--- | :--- |
| **Número de WhatsApp** | `CONFIG_BIMINDS.whatsapp.numero` | `"5215566136819"` (`+52 1 55 6613 6819`) | ✅ Oficial |
| **Mensaje de WhatsApp** | `CONFIG_BIMINDS.whatsapp.mensajePredeterminado` | `"Hola, vi tu página BIMINDS y me gustaría solicitar información o una cotización para reparar mi celular."` | ✅ Configurado |
| **Enlace de TikTok** | `CONFIG_BIMINDS.redesSociales.tiktok.url` | `"https://www.tiktok.com/@biminds?lang=es"` | ✅ Oficial |
| **Enlace de Facebook** | `CONFIG_BIMINDS.redesSociales.facebook.url` | `"https://www.facebook.com/profile.php?id=61581938736353&locale=es_LA"` | ✅ Oficial |
| **Canal de YouTube** | `CONFIG_BIMINDS.redesSociales.youtube.url` | `"https://www.youtube.com/@BIMINDSEldeloscelulares"` | ✅ Oficial |
| **Enlace de Instagram** | `CONFIG_BIMINDS.redesSociales.instagram.url` | `"https://www.instagram.com/biminds1?knvt=YTYwdmVvN3BkdTB6&utm_source=qr"` | ✅ Oficial |
| **Video 1 ("Cómo trabajamos")** | `CONFIG_BIMINDS.videos.comoTrabajamos` | `https://youtu.be/nStx2B9tzAo` (`nStx2B9tzAo`) | ✅ Oficial |
| **Video 2 ("Cómo contactarnos")** | `CONFIG_BIMINDS.videos.comoContactarnos` | `https://youtu.be/IrojY9a-Qc4` (`IrojY9a-Qc4`) | ✅ Oficial |
| **Video 3 ("Preguntas frecuentes")** | `CONFIG_BIMINDS.videos.preguntasFrecuentes` | `https://youtu.be/Frw4U8hO8HI` (`Frw4U8hO8HI`) | ✅ Oficial |
| **Ubicación del negocio** | `CONFIG_BIMINDS.negocio.ubicacion` | `"Cuernavaca / CDMX"` | ✅ Editable |
| **Fotografías del sitio** | Carpeta `img/` y `CONFIG_BIMINDS.imagenes` | `portada.jpg`, `reparacion.jpg`, `faq-video.jpg`, `celular.jpg` | ⏳ Sustituibles |

---

## 🚀 Cómo abrir y probar el sitio

1. **Directamente en el navegador:** Haz doble clic sobre `index.html` para abrirlo en cualquier navegador moderno (Chrome, Edge, Firefox, Safari).
2. **Mediante XAMPP (Apache):** Dado que el proyecto se encuentra en `c:\xampp\htdocs\Biminds`, con el servidor Apache activo en XAMPP puedes acceder desde `http://localhost/Biminds/`.
