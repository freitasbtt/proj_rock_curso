const themeToggle = document.querySelector("#switch");
const root = document.documentElement;

function updateThemeButton() {
  const isLight = root.classList.contains("light");
  themeToggle.setAttribute("aria-pressed", String(!isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Alternar para o tema escuro" : "Alternar para o tema claro");
}

themeToggle.addEventListener("click", () => {
  root.classList.toggle("light");
  updateThemeButton();
});

updateThemeButton();
