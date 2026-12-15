/**
 * ============================================================================
 * BIMINDS - El de los celulares
 * Archivo centralizado de configuración (js/configuracion.js)
 * ============================================================================
 * INSTRUCCIONES PARA ACTUALIZAR DATOS OFICIALES:
 * 1. Cambia el valor de `whatsapp.numero` por el número oficial incluyendo el
 *    código de país (para México es 521 + 10 dígitos, sin signos ni espacios).
 * 2. En `redesSociales`, coloca la URL completa de cada perfil oficial
 *    (por ejemplo: "https://www.tiktok.com/@tu_usuario").
 *    Mientras un enlace esté vacío ("") o marcado como "PENDIENTE", el botón
 *    permanecerá deshabilitado de forma segura para evitar redirigir a cuentas
 *    incorrectas, y mostrará un aviso informativo al visitante.
 * 3. En `videos`, reemplaza el `youtubeId` o la `url` por los videos oficiales
 *    del canal de YouTube de BIMINDS.
 * ============================================================================
 */

const CONFIG_BIMINDS = {
  // 1. Identidad y ubicación del negocio
  negocio: {
    nombre: "BIMINDS",
    eslogan: "El de los celulares",
    ubicacion: "Cuernavaca / CDMX",
    especialidades: "Reparación · Diagnóstico · Microsoldadura",
    anioCopyright: 2026
  },

  // 2. Configuración de contacto directo por WhatsApp
  whatsapp: {
    // Número oficial de BIMINDS (+52 1 55 6613 6819) con el prefijo 521 exacto registrado en WhatsApp
    numero: "5215566136819",
    esProvisional: false,
    mensajePredeterminado:
      "Hola, vi tu página BIMINDS y me gustaría solicitar información o una cotización para reparar mi celular."
  },

  // 3. Perfiles de redes sociales oficiales
  // NOTA: Dejar url en "" mientras no se tenga la cuenta confirmada para mantener el enlace deshabilitado de forma segura.
  redesSociales: {
    tiktok: {
      nombre: "TikTok",
      url: "https://www.tiktok.com/@biminds?lang=es",
      icono: "bi-tiktok"
    },
    instagram: {
      nombre: "Instagram",
      url: "https://www.instagram.com/biminds1?knvt=YTYwdmVvN3BkdTB6&utm_source=qr",
      icono: "bi-instagram"
    },
    facebook: {
      nombre: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61581938736353&locale=es_LA",
      icono: "bi-facebook"
    },
    youtube: {
      nombre: "YouTube",
      url: "https://www.youtube.com/@BIMINDSEldeloscelulares",
      icono: "bi-youtube"
    }
  },

  // 4. Videos oficiales de YouTube de BIMINDS (reproducción automática al desplazarse, 16:9)
  videos: {
    comoTrabajamos: {
      youtubeId: "nStx2B9tzAo",
      url: "https://youtu.be/nStx2B9tzAo?si=fz-uW2Nbw0RbjhJr",
      titulo: "Así trabajamos en BIMINDS",
      etiquetaMiniatura: "ASÍ TRABAJAMOS",
      duracion: "",
      miniatura: "img/reparacion.jpg",
      esProvisional: false
    },
    comoContactarnos: {
      youtubeId: "IrojY9a-Qc4",
      url: "https://youtu.be/IrojY9a-Qc4?si=P7sZCs2MF-8AkrZd",
      titulo: "Cómo contactarnos para tu reparación",
      etiquetaMiniatura: "CÓMO CONTACTARNOS",
      duracion: "",
      miniatura: "img/portada.jpg?v=6",
      esProvisional: false
    },
    preguntasFrecuentes: {
      youtubeId: "Frw4U8hO8HI",
      url: "https://www.youtube.com/watch?v=Frw4U8hO8HI",
      titulo: "¿Tienes dudas sobre tu reparación?",
      etiquetaMiniatura: "Preguntas frecuentes",
      duracion: "",
      miniatura: "img/faq-video.jpg",
      esProvisional: false
    }
  },

  // 5. Rutas de imágenes principales del sitio
  imagenes: {
    logo: "img/logo.png",
    portada: "img/portada.jpg?v=6",
    reparacion: "img/reparacion.jpg",
    faqVideo: "img/faq-video.jpg",
    celular: "img/celular.jpg"
  }
};

// Exportar globalmente para uso en funciones.js
window.CONFIG_BIMINDS = CONFIG_BIMINDS;
