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

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var header = document.querySelector(".site-header");
      var offset = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? "auto" : "smooth" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      history.pushState(null, "", id);
    });
  });

  /* ---------- Formulario de diagnóstico ---------- */
  var form = document.getElementById("form-diagnostico");
  if (!form) return;

  var statusEl = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var success = form.parentNode.querySelector(".form-success");
  var endpoint = form.getAttribute("data-ajax") || form.action;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value; });
    if (data._honey) return; // bot

    var btnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          // FormSubmit responde { success: "true" }; Formspree responde { ok: true }
          var ok = res.ok && json.success !== "false" && json.success !== false;
          if (!ok) throw new Error(json.message || "Error de envío");
        });
      })
      .then(function () {
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      })
      .catch(function () {
        statusEl.innerHTML = 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos a <a href="mailto:hola@somospacket.com">hola@somospacket.com</a>.';
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = btnText;
      });
  });
})();
