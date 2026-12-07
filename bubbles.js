// Floating soap bubbles. Click one to pop it.
const box = document.createElement("div");
box.className = "bubbles";
box.setAttribute("aria-hidden", "true");
for (let n = 0; n < 16; n++) {
  const b = document.createElement("i"), size = 20 + Math.random() * 60;
  Object.assign(b.style, { width: size + "px", height: size + "px", borderRadius: "50%", left: Math.random() * 95 + "%",
    animationDuration: 10 + Math.random() * 10 + "s", animationDelay: -Math.random() * 20 + "s" });
  b.onanimationiteration = () => b.classList.remove("pop");
  box.append(b);
}
document.body.append(box);
// Checks the click position because dashboard bubbles sit behind the page.
document.addEventListener("pointerdown", e => {
  if (e.target.closest("button, a, input, select, label, table, dialog, .panel, .login, header")) return;
  for (const b of box.children) {
    const r = b.getBoundingClientRect();
    if (Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) < r.width / 2) b.classList.add("pop");
  }
});
