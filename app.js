const $ = id => document.getElementById(id);
const S = window.SITE;
const link = (url, html, cls = "") => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${html}</a>`;
const slug = s => s.toLowerCase().replace(/[^a-z]+/g, "-");

$("about").textContent = S.about;
$("fiction").href = S.links.find(l => l[0] === "Fiction Portfolio")[1];

const img = $("photo");
img.onerror = () => { img.onerror = null; img.src = S.photoBackup; };
img.src = S.photo;

$("nav").innerHTML = SECTIONS.map(s => `<a href="#${slug(s.name)}">${s.name}</a>`).join("") + `<a href="#proud">Proud of</a>`;

const names = SECTIONS.map(s => `<span>${s.name}</span>✳`).join("");
$("ticker").innerHTML = names + names;

$("work").innerHTML = SECTIONS.map(s => {
  const items = s.items.map(([t, u]) => `<li>${link(u, `<span class="hl">${t}</span>`)}</li>`).join("");
  const all = s.all ? link(s.all, "All articles", "btn") : "";
  const body = items ? `<ul>${items}</ul>` : `<p class="solo">Browse every article on ${s.name}.</p>`;
  return `<section class="pub" id="${slug(s.name)}"><header><h2>${s.name}</h2><p>${s.beat}</p>${all}</header>${body}</section>`;
}).join("");

$("proudList").innerHTML = PROUD.map(([t, p, u]) => `<li>${link(u, `<h3>${t}</h3><span>${p}</span>`)}</li>`).join("");
$("links").innerHTML = `<a class="btn" href="mailto:${S.email}">Email Salma</a> ` + S.links.map(([n, u]) => link(u, n, "btn ghost")).join(" ");

/* typewriter */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let word = 0, n = S.topics[0].length, step = -1;
  (function type() {
    const text = S.topics[word];
    n += step;
    $("typed").textContent = text.slice(0, n);
    let wait = step > 0 ? 80 : 40;
    if (n === text.length) { step = -1; wait = 1800; }
    else if (n === 0) { step = 1; word = (word + 1) % S.topics.length; }
    setTimeout(type, wait);
  })();
}

/* reading progress and active publication */
const blocks = [...document.querySelectorAll(".pub, .proud")];
const tabs = [...$("nav").children];
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (scrollY / max) * 100 + "%";
  const current = blocks.findLast(b => b.getBoundingClientRect().top < innerHeight / 3);
  tabs.forEach(t => t.classList.toggle("on", !!current && t.hash === "#" + current.id));
}, { passive: true });

new IntersectionObserver(([e]) => e.isIntersecting && e.target.classList.add("on"), { threshold: 1 })
  .observe(document.querySelector(".sweep"));

/* menu */
const toggleMenu = open => {
  $("nav").hidden = !open;
  $("menu").setAttribute("aria-expanded", open);
  $("menu").textContent = open ? "Close" : "Menu";
};
$("menu").onclick = () => toggleMenu($("nav").hidden);
$("nav").onclick = e => e.target.closest("a") && toggleMenu(false);
addEventListener("keydown", e => e.key === "Escape" && toggleMenu(false));
addEventListener("click", e => e.target.closest(".bar") || toggleMenu(false));
