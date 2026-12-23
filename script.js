(() => {
  const heroBg = document.querySelector(".hero__bg");
  if (!heroBg) return;

  if (heroBg.complete && heroBg.naturalWidth > 0) {
    heroBg.classList.add("is-loaded");
    return;
  }

  heroBg.addEventListener("load", () => {
    heroBg.classList.add("is-loaded");
  });

  heroBg.addEventListener("error", () => {
    heroBg.hidden = true;
  });
})();
