const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-package]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector('select[name="service"]');
    const packageName = link.dataset.package;
    if (select) {
      const option = [...select.options].find(o => o.text.toLowerCase().includes(packageName.toLowerCase().split(" ")[0]));
      if (option) select.value = option.value;
    }
  });
});

document.querySelector("#project-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = (form.get("name") || "").trim();
  const business = (form.get("business") || "").trim();
  const service = form.get("service") || "";
  const details = (form.get("details") || "").trim();
  const message = [
    "Hello Muhammed Digital! I'd like to discuss a website project.",
    "",
    `Name: ${name}`,
    business ? `Business: ${business}` : "",
    `Service: ${service}`,
    details ? `Project details: ${details}` : "",
    "",
    "Please let me know the next steps."
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/2348128806622?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
