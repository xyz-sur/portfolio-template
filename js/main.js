// Isi dari dashboard emailjs.com. Selama kosong, form membuka aplikasi email (mailto).
const EMAILJS = { serviceId: "", templateId: "", publicKey: "" };
const TO = "mansyurj168@gmail.com";

// Tema tersimpan antar halaman
const root = document.documentElement, theme = document.getElementById("theme");
const apply = () => { theme.checked = root.dataset.theme === "light"; };
apply();
theme.addEventListener("change", () => {
  // checkbox juga dipakai CSS sebagai cadangan tanpa JavaScript
  root.dataset.theme = theme.checked ? "light" : "dark";
  try { localStorage.theme = root.dataset.theme; } catch (e) {}
});
addEventListener("pageshow", () => { try { root.dataset.theme = localStorage.theme || "dark"; } catch (e) {} apply(); });

// Kursor animasi (hanya perangkat dengan mouse)
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const outer = document.createElement("div"), inner = document.createElement("div");
  outer.className = "cursor outer"; inner.className = "cursor inner";
  document.body.append(outer, inner);
  root.classList.add("has-cursor");
  let x = 0, y = 0, ox = 0, oy = 0, down = false, over = false;
  const scale = () => {
    outer.style.scale = over ? 7 : down ? 5 : 1;
    inner.style.scale = over ? 0.84 : down ? 0.7 : 1;
  };
  addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY;
    inner.style.translate = `${x}px ${y}px`;
    over = !!e.target.closest("a, button, label, input, textarea");
    root.classList.add("cursor-on"); scale();
  });
  addEventListener("mousedown", () => { down = true; scale(); });
  addEventListener("mouseup", () => { down = false; scale(); });
  document.addEventListener("mouseleave", () => root.classList.remove("cursor-on"));
  (function follow() {
    ox += (x - ox) / 8; oy += (y - oy) / 8;
    outer.style.translate = `${ox}px ${oy}px`;
    requestAnimationFrame(follow);
  })();
}

// Form kontak: EmailJS
const form = document.querySelector(".contact__form");
if (form && EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey) {
  const note = document.querySelector(".co_alert"), btn = form.querySelector("button");
  const bar = document.createElement("div"); bar.className = "loading-bar"; bar.hidden = true;
  document.body.append(bar);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form);
    btn.disabled = true; btn.textContent = "Sending..."; bar.hidden = false; note.hidden = true;
    try {
      const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey,
          template_params: { from_name: f.get("email"), user_name: f.get("nama"), to_name: TO, message: f.get("pesan") }
        })
      });
      if (!r.ok) throw new Error(await r.text());
      note.textContent = "Pesan terkirim, terima kasih!"; note.className = "co_alert ok"; form.reset();
    } catch (err) {
      note.textContent = "Gagal mengirim: " + err.message; note.className = "co_alert fail";
    }
    btn.disabled = false; btn.textContent = "Send"; bar.hidden = true; note.hidden = false;
    note.scrollIntoView({ block: "center" });
  });
}
