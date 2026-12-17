const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text ?? ""; if (cls) e.className = cls; return e; };
document.querySelectorAll("[data-t]").forEach(e => e.textContent = SITE[e.dataset.t]);
if ($("#map")) $("#map").href = SITE.map;

for (const [id, rows] of [["#plan", SITE.plan], ["#duty", SITE.duty]])
  if ($(id)) rows.forEach(([a, b]) => { const li = el("li"); li.append(el("b", a), el("span", b)); $(id).append(li); });

if ($("#gallery-grid")) SITE.gallery.forEach(src => {
  const i = new Image(); i.alt = "Family photo"; i.src = src; i.onerror = () => i.remove(); $("#gallery-grid").append(i);
});

async function showWishes() {
  const box = $("#wish-list"); if (!box) return;
  let all = (await Store.list("wishes")).reverse();
  if (box.dataset.limit) all = all.slice(0, +box.dataset.limit);
  box.replaceChildren(...all.map(w => { const c = el("article", "", "panel"); c.append(el("p", w.text), el("b", "— " + w.name)); return c; }));
  if (!all.length) box.append(el("p", "No wishes yet. Be the first!"));
}
showWishes();

if ($("#wish-form")) $("#wish-form").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, name = f.elements.who.value.trim(), text = f.elements.msg.value.trim();
  if (!name || !text) return;
  await Store.add("wishes", { name, text });
  f.reset(); showWishes();
};
