let lenis = null;
export const setLenis = (l) => { lenis = l; };

export const scrollToId = (e, id) => {
  e?.preventDefault?.();
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};
