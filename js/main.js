/* Packet · somospacket.com */
(function () {
  "use strict";

  /* ---------- Menú en celular ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-principal");
  var toggleLabel = toggle ? toggle.querySelector(".sr-only") : null;

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("is-open", open);
    if (toggleLabel) toggleLabel.textContent = open ? "Cerrar menú" : "Abrir menú";
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Desplazamiento suave ----------
     (CSS scroll-behavior ya lo hace; esto lo asegura en navegadores
     antiguos y mueve el foco a la sección para lectores de pantalla) */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function scrollToSection(target, url) {
    var header = document.querySelector(".site-header");
    var offset = header ? header.offsetHeight : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? "auto" : "smooth" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    history.pushState(null, "", url);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      scrollToSection(target, id);
    });
  });

  /* ---------- Formulario de diagnóstico ---------- */
  var form = document.getElementById("form-diagnostico");
  if (!form) return;

  var statusEl = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var success = form.parentNode.querySelector(".form-success");
  /* ---------- Servicio de interés ----------
     Los botones «Quiero Full Commerce» y «Quiero Boost» llevan a
     ?servicio=...#diagnostico. Sin JavaScript, la página carga en el
     formulario con «Aún no lo sé»; con JavaScript, se preselecciona el
     servicio y se baja al formulario sin recargar. */
  var SERVICIOS = { "full-commerce": "Packet Full Commerce", "boost": "Packet Boost" };
  var servicioSelect = form.elements.servicio;

  function preseleccionarServicio(clave) {
    if (servicioSelect && SERVICIOS[clave]) servicioSelect.value = SERVICIOS[clave];
  }

  preseleccionarServicio(new URLSearchParams(window.location.search).get("servicio"));

  document.querySelectorAll("a[data-servicio]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = document.getElementById("diagnostico");
      if (!target) return;
      e.preventDefault();
      preseleccionarServicio(link.getAttribute("data-servicio"));
      scrollToSection(target, link.getAttribute("href"));
    });
  });

  var TIMEOUT_MS = 15000;
  var CALENDLY_URL = "https://calendly.com/joselyn-somospacket/30min";
  var REDIRECT_MS = 3000;
  var calendlyLink = document.getElementById("calendly-link");
  var ERROR_HTML = 'No pudimos enviar tu mensaje. Escríbenos a <a href="mailto:hola@somospacket.com">hola@somospacket.com</a> y te respondemos.';

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (form.elements["bot-field"].value) return; // bot

    var btnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    // Netlify Forms: POST a "/" con los campos codificados como formulario.
    // Si el servidor no responde en 15 s, se cancela y se muestra el error.
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
      signal: controller.signal
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Error de envío: " + res.status);
      })
      .then(function () {
        // Solo tras un envío exitoso: Calendly con nombre y correo ya llenos,
        // en la misma pestaña, a los 3 s (o de inmediato con «Ir ahora»).
        var calendlyUrl = CALENDLY_URL +
          "?name=" + encodeURIComponent(form.elements.nombre.value) +
          "&email=" + encodeURIComponent(form.elements.email.value);
        if (calendlyLink) calendlyLink.href = calendlyUrl;
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
        setTimeout(function () { window.location.href = calendlyUrl; }, REDIRECT_MS);
      })
      .catch(function () {
        statusEl.innerHTML = ERROR_HTML;
      })
      .finally(function () {
        clearTimeout(timer);
        submitBtn.disabled = false;
        submitBtn.textContent = btnText;
      });
  });
})();
