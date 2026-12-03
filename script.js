// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Fotos: se o arquivo ainda não existir, mostra um placeholder elegante
document.querySelectorAll(".photo-slot img").forEach((img) => {
  const markEmpty = () => {
    img.closest(".photo-slot").classList.add("is-empty");
    img.remove();
  };
  if (img.complete && img.naturalWidth === 0) markEmpty();
  else img.addEventListener("error", markEmpty, { once: true });
});

// Animação de entrada ao rolar
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Carrossel de avaliações (lidas de reviews.js)
(function () {
  const list = (window.REVIEWS || []).filter((r) => r && r.texto);
  if (!list.length) return;
  const wrap = document.getElementById("reviews");
  const track = document.getElementById("reviews-track");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  track.innerHTML = list.map((r) => `
    <article class="review">
      <div class="review-top">
        <span class="avatar">${esc((r.nome || "?").trim()[0].toUpperCase())}</span>
        <div>
          <div class="review-name">${esc(r.nome || "Cliente")}</div>
          <div class="review-date">${esc(r.data || "")}</div>
        </div>
      </div>
      <span class="stars" aria-label="5 estrelas">★★★★★</span>
      <p>“${esc(r.texto)}”</p>
    </article>`).join("");
  wrap.hidden = false;
  const step = () => track.querySelector(".review").offsetWidth + 24;
  wrap.querySelector(".prev").onclick = () => track.scrollBy({ left: -step() });
  wrap.querySelector(".next").onclick = () => track.scrollBy({ left: step() });
})();
