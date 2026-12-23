(() => {
  // 1. Hero banner graceful load / fallback
  const heroBg = document.querySelector(".hero__bg");
  if (heroBg) {
    if (heroBg.complete && heroBg.naturalWidth > 0) {
      heroBg.classList.add("is-loaded");
    } else {
      heroBg.addEventListener("load", () => heroBg.classList.add("is-loaded"));
      heroBg.addEventListener("error", () => {
        heroBg.hidden = true;
      });
    }
  }

  // 2. Launcher preview screenshot graceful load / fallback to CSS mockup
  const windowBody = document.querySelector(".window__body");
  const windowImg = document.querySelector(".window__img");
  if (windowBody && windowImg) {
    const showScreenshot = () => windowBody.classList.add("has-screenshot");
    if (windowImg.complete && windowImg.naturalWidth > 0) {
      showScreenshot();
    } else {
      windowImg.addEventListener("load", showScreenshot);
      windowImg.addEventListener("error", () => {
        windowImg.hidden = true;
      });
    }
  }

  // 3. Lightweight scroll-reveal (respecting prefers-reduced-motion)
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
})();
