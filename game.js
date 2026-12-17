const cv = $("#game"), c = cv.getContext("2d");
let y = 0, v = 0, x = 600, score = 0, running = false;
function draw() {
  c.clearRect(0, 0, 600, 240);
  c.fillStyle = "#5da33a"; c.fillRect(0, 200, 600, 12);
  c.fillStyle = "#79553a"; c.fillRect(0, 212, 600, 28);
  c.fillStyle = "#ffdd55"; c.fillRect(60, 168 - y, 32, 32);
  c.fillStyle = "#555"; c.fillRect(x, 168, 28, 32);
  c.fillStyle = "#000"; c.font = "28px VT323, monospace"; c.fillText("Score " + score, 12, 30);
}
function loop() {
  v -= 0.7; y = Math.max(0, y + v);
  x -= 5 + score * 0.2;
  if (x < -28) { x = 600 + Math.random() * 200; score++; }
  draw();
  if (x < 92 && x > 32 && y < 32) return end();
  requestAnimationFrame(loop);
}
function jump(e) {
  e.preventDefault();
  if (!running) { running = true; y = v = score = 0; x = 600; loop(); }
  if (y === 0) v = 12;
}
let endedAt = 0;
async function end() {
  endedAt = Date.now(); running = false;
  const name = $("#player").value.trim() || "Player";
  if (score) await Store.add("scores", { name, score });
  board();
}
async function board() {
  const top = (await Store.list("scores")).sort((a, b) => b.score - a.score).slice(0, 5);
  $("#top").replaceChildren(...top.map(s => { const li = el("li"); li.append(el("b", s.name), el("span", s.score)); return li; }));
}
const tryJump = e => { if (Date.now() - endedAt > 600) jump(e); else e.preventDefault(); };
cv.onpointerdown = tryJump;
addEventListener("keydown", e => { if (e.code === "Space" && e.target.tagName !== "INPUT") tryJump(e); });
draw(); board();
