import "./lib/theme";

// Mark the section being read, including when the last section is short.
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".contents nav a"));
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
if (links.length) {
  let current = -1;
  const update = () => {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let active = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= 150) active = index;
    });
    if (atEnd) {
      // Several anchors can share the same scroll position on tall displays.
      const target = links.findIndex(link => link.hash === location.hash);
      active = target >= active ? target : links.length - 1;
    }
    if (active === current) return;
    links[current]?.removeAttribute("aria-current");
    links[active].setAttribute("aria-current", "location");
    current = active;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("hashchange", update);
}
