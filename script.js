// Monta o site a partir de conteudo.js (window.SITE)
const SITE = window.SITE || {};
const FOTOS = "assets/fotos/";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $all = (sel) => document.querySelectorAll(sel);

(function aplicarConteudo() {
  const c = SITE.contato || {};
  const g = SITE.google || {};

  // Links
  const links = {
    whatsapp: c.whatsapp && `https://api.whatsapp.com/send?phone=${c.whatsapp}&text=${encodeURIComponent(c.mensagemWhatsapp || "")}`,
    instagram: c.instagram && `https://instagram.com/${c.instagram}`,
    taggo: c.taggo,
    email: c.email && `mailto:${c.email}`,
    "google-perfil": g.linkPerfil,
    "google-avaliar": g.linkAvaliar,
  };
  $all("[data-link]").forEach((a) => { const v = links[a.dataset.link]; if (v) a.href = v; });

  // Textos soltos
  const textos = { nota: g.nota, total: g.totalAvaliacoes, whatsapp: c.whatsappExibicao, instagram: c.instagram, email: c.email };
  $all("[data-txt]").forEach((el) => { const v = textos[el.dataset.txt]; if (v != null) el.textContent = v; });

  // Mapa
  const mapa = document.querySelector("[data-mapa]");
  if (mapa && g.buscaMapa) mapa.src = `https://maps.google.com/maps?q=${encodeURIComponent(g.buscaMapa)}&hl=pt-BR&output=embed`;

  // Horários
  const hor = document.getElementById("horarios");
  if (hor && SITE.horarios) hor.innerHTML = SITE.horarios.map((h) => `${esc(h.dias)} · ${esc(h.horas)}`).join(" &nbsp;·&nbsp; ");

  // Serviços
  const servicos = SITE.servicos || [];
  const lista = document.getElementById("servicos-lista");
  if (lista) lista.innerHTML = servicos.map((s, i) => `
    <li class="service reveal">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <div>
        <h3>${esc(s.nome)}</h3>
        <p class="meta">${esc(s.detalhe)}</p>
      </div>
      <p class="desc">${esc(s.descricao)}</p>
      <span class="price">${esc(s.preco)}</span>
    </li>`).join("");
  const rod = document.getElementById("rodape-servicos");
  if (rod && servicos.length) rod.textContent = servicos.map((s) => s.nome.replace(/^Massagem (de )?/i, "")).join(" · ");

  // Fotos fixas
  const f = SITE.fotos || {};
  $all("[data-foto]").forEach((img) => { const v = f[img.dataset.foto]; if (v) img.src = FOTOS + v; });

  // Galeria
  const gal = document.getElementById("galeria-grid");
  if (gal) gal.innerHTML = (f.galeria || []).map((foto, i) => `
    <figure class="photo-slot${i % 2 ? " offset" : ""} reveal">
      <img src="${esc(FOTOS + foto.arquivo)}" alt="${esc(foto.legenda || `Shiatsu — foto ${i + 1}`)}" loading="lazy" />
      <figcaption class="photo-empty">Foto ${i + 1}</figcaption>
      ${foto.legenda ? `<figcaption class="photo-caption">${esc(foto.legenda)}</figcaption>` : ""}
    </figure>`).join("");

  // Avaliações
  const lista2 = (SITE.avaliacoes || []).filter((r) => r && r.texto);
  if (lista2.length) {
    const wrap = document.getElementById("reviews");
    const track = document.getElementById("reviews-track");
    track.innerHTML = lista2.map((r) => `
      <article class="review">
        <div class="review-top">
          <span class="avatar">${esc((r.nome || "?").trim()[0].toUpperCase())}</span>
          <div>
            <div class="review-name">${esc(r.nome || "Cliente")}</div>
            <div class="review-date">${esc(r.data)}</div>
          </div>
        </div>
        <span class="stars" aria-label="5 estrelas">★★★★★</span>
        <p>“${esc(r.texto)}”</p>
      </article>`).join("");
    wrap.hidden = false;
    const passo = () => track.querySelector(".review").offsetWidth + 24;
    wrap.querySelector(".prev").onclick = () => track.scrollBy({ left: -passo() });
    wrap.querySelector(".next").onclick = () => track.scrollBy({ left: passo() });
  }
})();

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Fotos que ainda não existem viram um placeholder elegante
$all(".photo-slot img").forEach((img) => {
  const vazio = () => { img.closest(".photo-slot").classList.add("is-empty"); img.remove(); };
  if (img.complete && img.naturalWidth === 0) vazio();
  else img.addEventListener("error", vazio, { once: true });
});

// Animação de entrada ao rolar
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
$all(".reveal").forEach((el) => io.observe(el));

// Janelas com imagem (ex.: restrições): abre ao clicar no link, fecha no X, Esc ou clique fora
$all("[data-abrir]").forEach((link) => {
  const dlg = document.getElementById(link.dataset.abrir);
  if (!dlg || typeof dlg.showModal !== "function") return;
  const img = dlg.querySelector("img");
  // Se a imagem ainda não foi enviada, esconde o link para não abrir uma janela vazia
  const esconder = () => (link.closest("p") || link).remove();
  if (img && img.complete && img.naturalWidth === 0) esconder();
  else if (img) img.addEventListener("error", esconder, { once: true });
  link.addEventListener("click", (e) => { e.preventDefault(); dlg.showModal(); });
  dlg.querySelector(".lightbox-close")?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
});
