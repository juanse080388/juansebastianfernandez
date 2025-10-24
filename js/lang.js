document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".language-switch button");
  const elements = document.querySelectorAll("[data-es]");

  // Aplicar idioma por defecto
  const defaultLang = "es";
  elements.forEach((el) => {
    const text = el.getAttribute(`data-${defaultLang}`);
    if (text) el.textContent = text;
  });

  // Cambiar idioma al hacer click
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      elements.forEach((el) => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) el.textContent = text;
      });
    });
  });
});