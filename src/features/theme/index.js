const THEME_BY_QUERY_PARAM = {
  light: "color-scheme-light",
  dark: "color-scheme-dark",
};

export const setupTheme = () => {
  const savedTheme = localStorage.getItem("theme");
  const theme = THEME_BY_QUERY_PARAM[savedTheme];

  if (!theme) {
    return
  }

  document.body.classList.add(theme);
};
