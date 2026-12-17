const $ = (s) => document.querySelector(s);
const header = $("header"),
  menu = $("#menu"),
  video = $("video"),
  motion = $("#motion");
const links = [...document.querySelectorAll("nav a")];
function toggle(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => toggle(!header.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
header.onfocusout = (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggle(false);
};
matchMedia("(max-width:1100px)").onchange = () => toggle(false);
function sync() {
  header.classList.toggle("dark", scrollY > 30);
  links.forEach((a) => a.classList.toggle("active", a.hash === location.hash));
}
onscroll = onhashchange = sync;
sync();
const track = $(".ticker div");
const copy = track.cloneNode(true);
copy.setAttribute("aria-hidden", "true");
copy.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
track.after(copy);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(hover:hover) and (pointer:fine)");
const cards = [...document.querySelectorAll("article")];
for (const card of cards) {
  const desc = card.querySelector("p");
  new ResizeObserver(() =>
    card.style.setProperty("--lift", desc.offsetHeight + 16 + "px"),
  ).observe(desc);
  card.tabIndex = 0;
  card.onpointerenter = (e) => {
    const b = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - b.left + "px");
    card.style.setProperty("--y", e.clientY - b.top + "px");
  };
  card.onclick = () => card.classList.toggle("show");
  card.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      card.click();
    }
    if (e.key === "Escape") {
      card.classList.remove("show");
      card.blur();
    }
  };
  card.onmouseleave = () => card.classList.remove("show");
  card.onblur = () => card.classList.remove("show");
}
let animations, paused;
function cursor() {
  const dot = $("#cursor"),
    glow = $("#glow");
  gsap.set([dot, glow], {
    xPercent: -50,
    yPercent: -50,
    transformOrigin: "50% 50%",
  });
  const x = gsap.quickTo(glow, "x", { duration: 0.55, ease: "power3.out" });
  const y = gsap.quickTo(glow, "y", { duration: 0.55, ease: "power3.out" });
  let over = false;
  function move(e) {
    if (e.pointerType === "touch") return;
    gsap.set(dot, { x: e.clientX, y: e.clientY, opacity: 1 });
    glow.style.opacity = 1;
    x(e.clientX);
    y(e.clientY);
    const next = !!e.target.closest("a,button,article");
    if (next !== over) {
      over = next;
      dot.classList.toggle("over", over);
      gsap.to(dot, {
        scale: over ? 2.6 : 1,
        duration: 0.32,
        overwrite: "auto",
      });
    }
  }
  function hide() {
    dot.style.opacity = glow.style.opacity = 0;
  }
  document.addEventListener("pointermove", move);
  document.documentElement.addEventListener("pointerleave", hide);
  return () => {
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", hide);
    gsap.killTweensOf([dot, glow]);
    dot.classList.remove("over");
    hide();
  };
}
function animate(stop) {
  paused = stop;
  document.documentElement.classList.toggle("paused", stop);
  motion.textContent = stop ? "Play motion" : "Pause motion";
  animations?.revert();
  if (stop) {
    video.pause();
    return;
  }
  video.play().catch(() => {});
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  animations = gsap.matchMedia();
  animations.add(fine.media, cursor);
  animations.add(
    {
      small: "(max-width:760px)",
      wide: "(min-width:761px)",
      desktop: "(min-width:1101px)",
    },
    (ctx) => {
      const { small, desktop } = ctx.conditions;
      const scrub = (trigger, start, end) => ({
        trigger,
        start,
        end,
        scrub: small ? 0.35 : 1,
        invalidateOnRefresh: true,
      });
      gsap.from(".intro > *", {
        y: small ? 12 : 32,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.to(header, {
        backgroundColor: "#000",
        height: desktop ? 90 : 68,
        ease: "none",
        scrollTrigger: scrub("#home", "top -10%", "top -32%"),
      });
      gsap.fromTo(
        "main",
        { backgroundColor: "rgba(0,0,0,.4)" },
        {
          backgroundColor: "#000",
          ease: "none",
          scrollTrigger: scrub("#home", "top -40%", "top -80%"),
        },
      );
      const line = gsap.to(".ticker div", {
        xPercent: -100,
        repeat: -1,
        ease: "none",
        duration: track.offsetWidth / (small ? 45 : 88),
      });
      const ticker = $(".ticker");
      ticker.onfocusin = () => line.pause();
      ticker.onfocusout = () => {
        ticker.scrollLeft = 0;
        line.play();
      };
      gsap.from("#about > *", {
        y: small ? 35 : 90,
        opacity: 0,
        stagger: 0.1,
        scrollTrigger: scrub("#about", "top 85%", "top 50%"),
      });
      for (const el of cards)
        gsap.from(el, {
          y: small ? 18 : 32,
          opacity: 0.35,
          duration: 0.65,
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      const travel = () => Math.min(innerWidth * 0.095, 155);
      gsap.from(".words b:first-child", {
        x: () => -travel(),
        y: () => -travel() * 0.75,
        scrollTrigger: scrub(".words", "top 88%", "top 48%"),
      });
      gsap.from(".words b:last-child", {
        x: travel,
        y: () => travel() * 0.75,
        scrollTrigger: scrub(".words", "bottom 103%", "bottom 64%"),
      });
      gsap.from(".words p", {
        opacity: 0.25,
        scale: 0.91,
        scrollTrigger: scrub(".words", "top 88%", "center 55%"),
      });
      gsap.from(".finish h2", {
        yPercent: 100,
        scrollTrigger: scrub(".finish", "top 95%", "top 68%"),
      });
      return () => {
        ticker.onfocusin = ticker.onfocusout = null;
      };
    },
  );
}
motion.onclick = () => animate(!paused);
reduced.onchange = () => animate(reduced.matches);
animate(reduced.matches);
document.fonts.ready.then(() => window.ScrollTrigger?.refresh());
