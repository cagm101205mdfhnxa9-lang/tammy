/* =========================================================
   CONFIGURA AQUÍ TUS DATOS
   ========================================================= */
const MI_NOMBRE = "tamarindos";
const MI_PRESENTACION =
  "vendo tamarindos.";

// Número con código de país y sin espacios, signos ni el símbolo +.
// Ejemplo para México: "525512345678"
const NUMERO_WHATSAPP = "525500000000";

const MENSAJE_WHATSAPP = "Hola, vi tu página sobre Miguel Hidalgo y quiero comentarte algo.";

/* =========================================================
   TEXTO DE LA SECCIÓN "SOBRE MÍ"
   ========================================================= */
document.getElementById("aboutName").textContent = MI_NOMBRE;
document.getElementById("aboutText").textContent = MI_PRESENTACION;

/* =========================================================
   BOTÓN DE WHATSAPP
   ========================================================= */
document.getElementById("whatsappBtn").addEventListener("click", () => {
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;
  window.open(url, "_blank", "noopener");
});

/* =========================================================
   MENÚ EN CELULAR
   ========================================================= */
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
  const abierto = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(abierto));
});

links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

/* =========================================================
   MARCAR LA SECCIÓN ACTIVA EN EL MENÚ
   ========================================================= */
const secciones = document.querySelectorAll("main section[id]");
const enlaces = document.querySelectorAll(".nav__links a");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlaces.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === `#${entrada.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

secciones.forEach((s) => observador.observe(s));

/* =========================================================
   MURCIÉLAGOS VOLANDO EN EL INICIO
   ========================================================= */
const cuarto = document.getElementById("bats");
if (cuarto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 6; i++) {
    const m = document.createElement("span");
    m.className = "bat";
    m.textContent = "🦇";
    m.style.top = `${8 + Math.random() * 55}%`;
    m.style.animationDuration = `${14 + Math.random() * 12}s`;
    m.style.animationDelay = `${-Math.random() * 20}s`;
    cuarto.appendChild(m);
  }
}