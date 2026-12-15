/**
 * ============================================================================
 * BIMINDS - El de los celulares
 * Funcionalidades e interacciones del sitio (js/funciones.js)
 * ============================================================================
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const config = window.CONFIG_BIMINDS;
    if (!config) {
      console.error("No se encontró CONFIG_BIMINDS. Verifica que js/configuracion.js se cargue antes de js/funciones.js.");
      return;
    }

    aplicarDatosNegocio(config);
    configurarBotonesWhatsApp(config);
    configurarRedesSociales(config);
    configurarVideosYouTube(config);
    configurarNavegacionYScroll();
    iniciarAnimacionesScroll();
  });

  /**
   * 1. Aplica textos e imágenes configurables desde CONFIG_BIMINDS
   */
  function aplicarDatosNegocio(config) {
    // Textos del negocio
    if (config.negocio) {
      document.querySelectorAll("[data-config]").forEach(function (el) {
        const clave = el.getAttribute("data-config");
        if (config.negocio[clave] !== undefined) {
          el.textContent = config.negocio[clave];
        }
      });
    }

    // Imágenes principales configurables
    if (config.imagenes) {
      const mapaImagenes = [
        { id: "img-portada", ruta: config.imagenes.portada },
        { id: "img-video-proceso", ruta: config.imagenes.reparacion },
        { id: "img-video-faq", ruta: config.imagenes.faqVideo },
        { id: "img-celular-decor", ruta: config.imagenes.celular }
      ];

      mapaImagenes.forEach(function (item) {
        const imgEl = document.getElementById(item.id);
        if (imgEl && item.ruta) {
          imgEl.setAttribute("src", item.ruta);
        }
      });
    }
  }

  /**
   * 2. Genera y asigna el enlace oficial https://wa.me/NUMERO con mensaje predeterminado
   */
  function configurarBotonesWhatsApp(config) {
    if (!config.whatsapp || !config.whatsapp.numero) return;

    // Limpiar cualquier espacio o carácter no numérico del teléfono
    const numeroLimpio = String(config.whatsapp.numero).replace(/\D/g, "");
    const mensaje = config.whatsapp.mensajePredeterminado || "";
    const urlWhatsApp =
      "https://wa.me/" +
      numeroLimpio +
      (mensaje ? "?text=" + encodeURIComponent(mensaje) : "");

    const botonesWa = document.querySelectorAll('[data-whatsapp="cta"]');
    botonesWa.forEach(function (boton) {
      boton.setAttribute("href", urlWhatsApp);
      boton.setAttribute("target", "_blank");
      boton.setAttribute("rel", "noopener noreferrer");
    });
  }

  /**
   * 3. Configura los enlaces de redes sociales (TikTok, Instagram, Facebook, YouTube)
   *    Si la URL aún no está configurada, deshabilita el enlace de forma clara y segura.
   */
  function configurarRedesSociales(config) {
    if (!config.redesSociales) return;

    const enlacesSociales = document.querySelectorAll("[data-social]");
    enlacesSociales.forEach(function (enlace) {
      const claveRed = enlace.getAttribute("data-social");
      const datosRed = config.redesSociales[claveRed];

      if (!datosRed) return;

      const urlConfigurada = (datosRed.url || "").trim();
      const esUrlValida =
        urlConfigurada.length > 0 &&
        !urlConfigurada.toUpperCase().startsWith("PENDIENTE") &&
        /^https?:\/\//i.test(urlConfigurada);

      if (esUrlValida) {
        enlace.setAttribute("href", urlConfigurada);
        enlace.setAttribute("target", "_blank");
        enlace.setAttribute("rel", "noopener noreferrer");
        enlace.removeAttribute("aria-disabled");
        enlace.classList.remove("social-unconfigured");
        enlace.setAttribute("title", "Visitar " + datosRed.nombre + " oficial de BIMINDS");
      } else {
        // Mantener deshabilitado de forma clara sin redirigir a perfiles incorrectos
        enlace.setAttribute("href", "#");
        enlace.setAttribute("aria-disabled", "true");
        enlace.classList.add("social-unconfigured");
        enlace.setAttribute(
          "title",
          datosRed.nombre + " oficial de BIMINDS (enlace pendiente de configurar)"
        );

        enlace.addEventListener("click", function (evento) {
          evento.preventDefault();
          mostrarAvisoRedPendiente(datosRed.nombre);
        });
      }
    });
  }

  /**
   * Muestra una notificación amigable cuando una red social aún no tiene su URL oficial configurada
   */
  function mostrarAvisoRedPendiente(nombreRed) {
    const toastEl = document.getElementById("socialToast");
    const toastMsg = document.getElementById("socialToastMsg");

    if (toastMsg) {
      toastMsg.textContent =
        "El enlace oficial de " +
        nombreRed +
        " está pendiente de configuración. Mientras tanto, contáctanos directamente por WhatsApp.";
    }

    if (toastEl && window.bootstrap && window.bootstrap.Toast) {
      const toastInstance = window.bootstrap.Toast.getOrCreateInstance(toastEl, {
        delay: 4200
      });
      toastInstance.show();
    }
  }

  // Registro interno de reproductores YouTube activos para controlar play/pause al desplazarse
  const reproductoresActivos = {};

  /**
   * 4. Configura la reproducción automática al desplazarse (scroll) e inline 16:9 de los videos de YouTube
   */
  function configurarVideosYouTube(config) {
    if (!config.videos) return;

    // Actualizar metadatos visibles (etiqueta y título)
    Object.keys(config.videos).forEach(function (claveVideo) {
      const infoVideo = config.videos[claveVideo];
      if (!infoVideo) return;

      document
        .querySelectorAll('[data-video-label="' + claveVideo + '"]')
        .forEach(function (el) {
          el.textContent = infoVideo.duracion
            ? "Ver video (" + infoVideo.duracion + ")"
            : "Ver video con sonido";
        });

      document
        .querySelectorAll('[data-video-title="' + claveVideo + '"]')
        .forEach(function (el) {
          if (infoVideo.titulo) el.textContent = infoVideo.titulo;
        });
    });

    // Asignar evento manual (al hacer clic en "Ver video" o en el botón de reproducir, se reproduce CON sonido)
    const disparadores = document.querySelectorAll("[data-video-trigger]");
    disparadores.forEach(function (boton) {
      boton.addEventListener("click", function () {
        const claveVideo = boton.getAttribute("data-video-trigger");
        reproducirVideoEnPagina(claveVideo, config, { conSonido: true, desplazar: true });
      });
    });

    // Reproducción automática al desplazarse por la página (scroll)
    const tarjetasVideo = document.querySelectorAll(".video-card-biminds[data-video-key]");
    if ("IntersectionObserver" in window && tarjetasVideo.length > 0) {
      const observadorVideos = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            const claveVideo = entrada.target.getAttribute("data-video-key");
            if (!claveVideo) return;

            if (entrada.isIntersecting && entrada.intersectionRatio >= 0.35) {
              // Pausar los demás videos para que solo se reproduzca el visible
              Object.keys(reproductoresActivos).forEach(function (otraClave) {
                if (otraClave !== claveVideo) {
                  enviarComandoYouTube(otraClave, "pauseVideo");
                }
              });

              if (reproductoresActivos[claveVideo]) {
                enviarComandoYouTube(claveVideo, "playVideo");
              } else {
                // Los navegadores exigen mute=1 para permitir autoplay automático al hacer scroll
                reproducirVideoEnPagina(claveVideo, config, { conSonido: false, desplazar: false });
              }
            } else {
              // Al salir de la vista, pausar automáticamente
              if (reproductoresActivos[claveVideo]) {
                enviarComandoYouTube(claveVideo, "pauseVideo");
              }
            }
          });
        },
        {
          threshold: [0, 0.35, 0.65]
        }
      );

      tarjetasVideo.forEach(function (tarjeta) {
        observadorVideos.observe(tarjeta);
      });
    }
  }

  /**
   * Envía un comando oficial (playVideo, pauseVideo, unMute, setVolume) al iframe de YouTube
   */
  function enviarComandoYouTube(claveVideo, comando, argumentos) {
    const registro = reproductoresActivos[claveVideo];
    if (!registro || !registro.iframe || !registro.iframe.contentWindow) return;

    try {
      registro.iframe.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: comando,
          args: argumentos || []
        }),
        "*"
      );
    } catch {
      // Ignorar si el iframe aún no está listo
    }
  }

  /**
   * Extrae el identificador de 11 caracteres de una URL o ID de YouTube
   */
  function extraerYouTubeId(infoVideo) {
    if (!infoVideo) return "";

    if (infoVideo.youtubeId && /^[a-zA-Z0-9_-]{11}$/.test(infoVideo.youtubeId.trim())) {
      return infoVideo.youtubeId.trim();
    }

    const url = (infoVideo.url || "").trim();
    if (!url) return "";

    const patron =
      /(?:youtube(?:-nocookie)?\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const coincidencia = url.match(patron);
    return coincidencia && coincidencia[1] ? coincidencia[1] : "";
  }

  /**
   * Inserta el iframe de YouTube dentro de la tarjeta 16:9 correspondiente y lo reproduce
   */
  function reproducirVideoEnPagina(claveVideo, config, opciones) {
    const opts = opciones || {};
    const conSonido = Boolean(opts.conSonido);
    const desplazar = Boolean(opts.desplazar);

    const infoVideo = config.videos && config.videos[claveVideo];
    if (!infoVideo) return;

    const tarjeta = document.getElementById("video-card-" + claveVideo);
    if (!tarjeta) return;

    const contenedorRatio = tarjeta.querySelector(".video-ratio-box");
    if (!contenedorRatio) return;

    // Pausar cualquier otro video activo
    Object.keys(reproductoresActivos).forEach(function (otraClave) {
      if (otraClave !== claveVideo) {
        enviarComandoYouTube(otraClave, "pauseVideo");
      }
    });

    // Si ya existe el iframe montado, reproducirlo (y activar sonido si fue por clic)
    if (reproductoresActivos[claveVideo]) {
      if (conSonido) {
        enviarComandoYouTube(claveVideo, "unMute");
        enviarComandoYouTube(claveVideo, "setVolume", [100]);
        ocultarBotonSonido(tarjeta);
      }
      enviarComandoYouTube(claveVideo, "playVideo");
      if (desplazar) {
        tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const youtubeId = extraerYouTubeId(infoVideo);
    if (!youtubeId) {
      console.warn("No se encontró un ID de YouTube válido para:", claveVideo);
      return;
    }

    const parametros = new URLSearchParams({
      autoplay: "1",
      mute: conSonido ? "0" : "1",
      enablejsapi: "1",
      rel: "0",
      modestbranding: "1",
      playsinline: "1"
    });

    if (
      window.location.protocol === "http:" ||
      window.location.protocol === "https:"
    ) {
      parametros.set("origin", window.location.origin);
    }

    const iframe = document.createElement("iframe");
    iframe.setAttribute(
      "src",
      "https://www.youtube.com/embed/" +
        encodeURIComponent(youtubeId) +
        "?" +
        parametros.toString()
    );
    iframe.setAttribute("title", infoVideo.titulo || "Video de BIMINDS");
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    );
    iframe.setAttribute("allowfullscreen", "allowfullscreen");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "0";

    // Reemplazar la capa de miniatura por el reproductor de YouTube
    contenedorRatio.innerHTML = "";
    contenedorRatio.appendChild(iframe);

    reproductoresActivos[claveVideo] = { iframe: iframe, silenciado: !conSonido };

    // Si arrancó automáticamente en silencio por política del navegador, mostrar botón rápido para activar sonido
    if (!conSonido) {
      mostrarBotonSonido(tarjeta, claveVideo);
    }

    if (desplazar) {
      tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /**
   * Agrega un botón discreto "Activar sonido" sobre la esquina superior derecha del video en autoplay
   */
  function mostrarBotonSonido(tarjeta, claveVideo) {
    ocultarBotonSonido(tarjeta);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-unmute-video";
    btn.setAttribute("aria-label", "Activar sonido del video");
    btn.innerHTML = '<i class="bi bi-volume-mute-fill" aria-hidden="true"></i><span>Activar sonido</span>';

    btn.addEventListener("click", function () {
      enviarComandoYouTube(claveVideo, "unMute");
      enviarComandoYouTube(claveVideo, "setVolume", [100]);
      enviarComandoYouTube(claveVideo, "playVideo");
      if (reproductoresActivos[claveVideo]) {
        reproductoresActivos[claveVideo].silenciado = false;
      }
      ocultarBotonSonido(tarjeta);
    });

    tarjeta.appendChild(btn);
  }

  function ocultarBotonSonido(tarjeta) {
    const existente = tarjeta.querySelector(".btn-unmute-video");
    if (existente) existente.remove();
  }

  /**
   * 5. Controla el estado visual de la barra de navegación, cierre en móvil y sección activa
   */
  function configurarNavegacionYScroll() {
    const cabecera = document.getElementById("cabecera");
    const menuColapsable = document.getElementById("menuPrincipal");
    const enlacesMenu = document.querySelectorAll(".nav-links-biminds .nav-link");

    // Efecto de sombra al hacer scroll
    function actualizarCabecera() {
      if (!cabecera) return;
      if (window.scrollY > 24) {
        cabecera.classList.add("scrolled");
      } else {
        cabecera.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", actualizarCabecera, { passive: true });
    actualizarCabecera();

    // Cerrar menú desplegable en móviles al hacer clic en un enlace
    enlacesMenu.forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        if (
          menuColapsable &&
          menuColapsable.classList.contains("show") &&
          window.bootstrap &&
          window.bootstrap.Collapse
        ) {
          const instanciaCollapse =
            window.bootstrap.Collapse.getInstance(menuColapsable);
          if (instanciaCollapse) {
            instanciaCollapse.hide();
          }
        }
      });
    });

    // Actualizar enlace activo según la sección visible
    const secciones = document.querySelectorAll(".section-observer[id]");
    if ("IntersectionObserver" in window && secciones.length > 0) {
      const observadorSecciones = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
              const idActivo = entrada.target.getAttribute("id");
              enlacesMenu.forEach(function (enlace) {
                const seccionObjetivo = enlace.getAttribute("data-section");
                if (seccionObjetivo === idActivo) {
                  enlace.classList.add("active");
                } else {
                  enlace.classList.remove("active");
                }
              });
            }
          });
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: 0.05
        }
      );

      secciones.forEach(function (seccion) {
        observadorSecciones.observe(seccion);
      });
    }
  }

  /**
   * 6. Animación discreta de aparición de bloques al desplazarse
   */
  function iniciarAnimacionesScroll() {
    const elementosAnimables = document.querySelectorAll(".reveal-item");
    if (!elementosAnimables.length) return;

    const prefiereReducirMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefiereReducirMovimiento || !("IntersectionObserver" in window)) {
      elementosAnimables.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observadorReveal = new IntersectionObserver(
      function (entradas, observer) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observer.unobserve(entrada.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.1
      }
    );

    elementosAnimables.forEach(function (el) {
      observadorReveal.observe(el);
    });
  }
})();
