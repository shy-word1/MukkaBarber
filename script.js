const serviceList = document.querySelector("#service-list");
const services = window.MUKKA_CONFIG?.services ?? [];
if (serviceList) {
  serviceList.innerHTML = services.map(item => `
    <article class="service-row">
      <div><h3>${item.name}</h3><p>${item.detail}</p></div>
      <strong class="service-price">${item.price}</strong>
    </article>`).join("");
}
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.textContent = "MUKKA BARBER · BIGUAÇU";
    fallback.setAttribute("role", "img");
    fallback.setAttribute("aria-label", img.alt || "Mukka Barber");
    img.replaceWith(fallback);
  }, { once: true });
});
document.querySelector("[data-ig-message]")?.addEventListener("click", event => {
  const status = document.querySelector("#ig-message-status");
  if (status) status.textContent = "Se o Instagram não abrir, acesse @mukkabarber_ diretamente.";
});