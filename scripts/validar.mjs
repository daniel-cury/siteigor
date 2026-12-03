// Confere o conteudo.js antes de publicar. Uso: node scripts/validar.mjs
// Se encontrar um erro, para a publicação e explica o problema em português.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const erros = [];
const avisos = [];

let SITE;
try {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(raiz, "conteudo.js"), "utf8"), ctx, { filename: "conteudo.js" });
  SITE = ctx.window.SITE;
} catch (e) {
  const linha = (e.stack || "").match(/conteudo\.js:(\d+)/);
  console.error(`\n❌ conteudo.js tem um erro de digitação${linha ? ` perto da linha ${linha[1]}` : ""}:`);
  console.error(`   ${e.message}`);
  console.error("   Dica: confira aspas e vírgulas no fim de cada item.\n");
  process.exit(1);
}

if (!SITE) { console.error("❌ conteudo.js não define window.SITE"); process.exit(1); }

const texto = (v, onde) => { if (typeof v !== "string" || !v.trim()) erros.push(`${onde} está vazio ou não está entre aspas`); };
const lista = (v, onde) => { if (!Array.isArray(v)) { erros.push(`${onde} precisa ser uma lista [ ... ]`); return []; } return v; };

const c = SITE.contato || {};
texto(c.whatsapp, "contato.whatsapp");
if (c.whatsapp && !/^\d{12,13}$/.test(c.whatsapp)) erros.push(`contato.whatsapp deve ter só números com 55 + DDD (ex.: 5511981239957). Está: "${c.whatsapp}"`);
texto(c.instagram, "contato.instagram");
if (c.instagram?.startsWith("@")) erros.push("contato.instagram: escreva sem o @");

const g = SITE.google || {};
texto(g.nota, "google.nota");
if (!Number.isInteger(g.totalAvaliacoes)) erros.push("google.totalAvaliacoes deve ser um número sem aspas (ex.: 18)");

lista(SITE.horarios, "horarios").forEach((h, i) => { texto(h?.dias, `horarios[${i + 1}].dias`); texto(h?.horas, `horarios[${i + 1}].horas`); });

lista(SITE.servicos, "servicos").forEach((s, i) => {
  ["nome", "detalhe", "descricao", "preco"].forEach((k) => texto(s?.[k], `servicos (${s?.nome || `item ${i + 1}`}).${k}`));
});

const f = SITE.fotos || {};
const existe = (arq) => fs.existsSync(path.join(raiz, "assets/fotos", arq));
for (const k of ["principal", "retrato", "sessao"]) if (f[k] && !existe(f[k])) avisos.push(`fotos.${k}: "${f[k]}" ainda não está em assets/fotos/ (aparece um espaço reservado)`);
lista(f.galeria, "fotos.galeria").forEach((foto, i) => {
  texto(foto?.arquivo, `fotos.galeria[${i + 1}].arquivo`);
  if (foto?.arquivo && !existe(foto.arquivo)) avisos.push(`galeria: "${foto.arquivo}" ainda não está em assets/fotos/`);
  if (foto?.arquivo && /\.heic$/i.test(foto.arquivo)) erros.push(`galeria: "${foto.arquivo}" é HEIC (iPhone) e não abre no navegador — envie em JPG`);
});

lista(SITE.avaliacoes, "avaliacoes").forEach((r, i) => { texto(r?.nome, `avaliacoes[${i + 1}].nome`); texto(r?.texto, `avaliacoes (${r?.nome || i + 1}).texto`); });

avisos.forEach((a) => console.log(`⚠️  ${a}`));
if (erros.length) {
  console.error("\n❌ Encontrei problemas no conteudo.js:");
  erros.forEach((e) => console.error(`   • ${e}`));
  process.exit(1);
}
console.log(`✅ conteudo.js ok — ${SITE.servicos.length} serviços, ${f.galeria.length} fotos na galeria, ${SITE.avaliacoes.length} avaliações.`);
