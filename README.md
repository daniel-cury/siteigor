# Site — Igor Venturini Shiatsu

Tudo o que muda com o tempo fica em **um único arquivo: [`conteudo.js`](conteudo.js)**.
Fotos ficam em [`assets/fotos/`](assets/fotos/). Não é preciso mexer em mais nada.

Dá para fazer tudo **pelo navegador ou pelo celular**, direto no GitHub, sem instalar nada.

---

## Pedidos mais comuns

### 📸 "Quero uma foto nova"
1. No GitHub, abra a pasta `assets/fotos` → **Add file → Upload files** → arraste a foto → **Commit changes**.
   **Antes, mande a foto para si mesmo pelo WhatsApp e use a que chegou.** O WhatsApp remove a localização GPS que o celular grava na foto (que pode revelar onde ela foi tirada) e já entrega em JPG. Se uma foto com localização for enviada, a publicação é bloqueada e o GitHub avisa qual arquivo apagar.
   O site reduz o tamanho das fotos sozinho. Fotos HEIC do iPhone não funcionam.
2. Abra `conteudo.js` → ícone do lápis ✏️ → na parte **FOTOS**, adicione uma linha na galeria:
   ```js
   { arquivo: "nome-da-foto.jpg", legenda: "" },
   ```
   Ou troque o nome em `principal`, `retrato` ou `sessao` para mudar as fotos fixas.
3. **Commit changes**.

### 💬 "Tenho um comentário novo do Google"
Em `conteudo.js`, na parte **COMENTÁRIOS**, copie um bloco e edite:
```js
{
  nome: "Fulana S.",
  data: "janeiro de 2027",
  texto: "Texto do comentário",
},
```
Aproveite e atualize `totalAvaliacoes` na parte **GOOGLE**.

### 💰 "Mudei o preço / criei um serviço novo"
Em `conteudo.js`, parte **SERVIÇOS E PREÇOS**: edite o `preco`, ou copie um bloco inteiro para criar outro serviço.

### 🕐 "Mudei o horário" / "Mudei o WhatsApp"
Em `conteudo.js`, partes **HORÁRIOS** e **CONTATO**.

---

## Publicação e segurança
- Toda alteração salva (commit) na branch `main` é publicada sozinha em 1–2 minutos.
- Antes de publicar, o GitHub **confere o `conteudo.js`**. Se houver erro de digitação (aspa ou vírgula faltando), a publicação para, a aba **Actions** mostra ❌ com a linha do problema e **o site no ar continua com a versão anterior** — nada quebra.
- Para conferir no computador: `node scripts/validar.mjs`

## Privacidade — regras de ouro
- **Só entra no repositório o que pode aparecer no site.** O histórico do git é público e permanente: apagar um arquivo depois não o remove do histórico.
- Nunca colocar aqui: CPF, endereço residencial, chave PIX, dados de clientes ou qualquer informação da anamnese.
- Foto com cliente só com **autorização de imagem por escrito** (mensagem de WhatsApp serve).
- Comentários: usar só a inicial do sobrenome e remover na hora se a pessoa pedir.
- Verificação em duas etapas ativa no GitHub e no Registro.br.

## Domínio próprio
1. Crie um arquivo `CNAME` na raiz com o domínio (ex.: `igorventurinishiatsu.com.br`).
2. No registro do domínio (Registro.br etc.), aponte:
   - Registros `A` do domínio raiz para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` de `www` para `daniel-cury.github.io`
3. Em *Settings → Pages*, informe o domínio e marque **Enforce HTTPS**.

## Estrutura (para quem for mexer no código)
| Arquivo | O que é |
|---|---|
| `conteudo.js` | **Conteúdo editável** (contatos, Google, horários, serviços, fotos, comentários) |
| `index.html` | Estrutura e textos institucionais (sobre, abordagem, sessão) |
| `styles.css` | Visual (paleta verde do logo no topo do arquivo) |
| `script.js` | Monta o site a partir do `conteudo.js` |
| `scripts/validar.mjs` | Conferência automática antes de publicar |
| `.github/workflows/publicar.yml` | Publicação no GitHub Pages + otimização das fotos |
