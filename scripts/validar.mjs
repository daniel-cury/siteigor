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
for (const k of ["principal", "retrato", "sessao", "restricoes"]) if (f[k] && !existe(f[k])) avisos.push(`fotos.${k}: "${f[k]}" ainda não está em assets/fotos/ (aparece um espaço reservado)`);
lista(f.galeria, "fotos.galeria").forEach((foto, i) => {
  texto(foto?.arquivo, `fotos.galeria[${i + 1}].arquivo`);
  if (foto?.arquivo && !existe(foto.arquivo)) avisos.push(`galeria: "${foto.arquivo}" ainda não está em assets/fotos/`);
  if (foto?.arquivo && /\.heic$/i.test(foto.arquivo)) erros.push(`galeria: "${foto.arquivo}" é HEIC (iPhone) e não abre no navegador — envie em JPG`);
});

lista(SITE.avaliacoes, "avaliacoes").forEach((r, i) => { texto(r?.nome, `avaliacoes[${i + 1}].nome`); texto(r?.texto, `avaliacoes (${r?.nome || i + 1}).texto`); });

// ---- Privacidade: nenhuma foto pode carregar localização GPS ----
// Fotos tiradas pelo celular costumam guardar as coordenadas de onde foram feitas
// (ex.: a casa onde ele atende). Lê o bloco EXIF/TIFF do arquivo, sem dependências.
function temGPS(buf) {
  const max = Math.min(buf.length - 8, 512 * 1024);
  for (let i = 0; i < max; i++) {
    const le = buf[i] === 0x49 && buf[i + 1] === 0x49 && buf[i + 2] === 0x2a && buf[i + 3] === 0x00; // "II*\0"
    const be = buf[i] === 0x4d && buf[i + 1] === 0x4d && buf[i + 2] === 0x00 && buf[i + 3] === 0x2a; // "MM\0*"
    if (!le && !be) continue;
    const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    try {
      const ifd0 = i + u32(i + 4);
      const n = u16(ifd0);
      if (n === 0 || n > 500) continue;
      for (let k = 0; k < n; k++) {
        const e = ifd0 + 2 + k * 12;
        if (u16(e) !== 0x8825) continue; // ponteiro para o bloco GPS
        const gps = i + u32(e + 8);
        const m = u16(gps);
        for (let j = 0; j < m; j++) {
          const tag = u16(gps + 2 + j * 12);
          if (tag === 2 || tag === 4) return true; // latitude / longitude
        }
      }
    } catch { /* bloco inválido: continua procurando */ }
  }
  return false;
}

const pastaFotos = path.join(raiz, "assets/fotos");
for (const arq of fs.existsSync(pastaFotos) ? fs.readdirSync(pastaFotos) : []) {
  if (!/\.(jpe?g|png|webp|heic|tiff?)$/i.test(arq)) continue;
  if (temGPS(fs.readFileSync(path.join(pastaFotos, arq)))) {
    erros.push(
      `a foto "${arq}" tem LOCALIZAÇÃO GPS gravada (pode revelar onde foi tirada). ` +
      `Apague-a de assets/fotos, mande a foto para si mesmo pelo WhatsApp (ele remove a localização) e suba de novo.`
    );
  }
}

avisos.forEach((a) => console.log(`⚠️  ${a}`));
if (erros.length) {
  console.error("\n❌ Encontrei problemas — a publicação foi interrompida:");
  erros.forEach((e) => console.error(`   • ${e}`));
  process.exit(1);
}
console.log(`✅ conteudo.js ok — ${SITE.servicos.length} serviços, ${f.galeria.length} fotos na galeria, ${SITE.avaliacoes.length} avaliações.`);
