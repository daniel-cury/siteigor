# Site — Igor Venturini Shiatsu

Site estático (HTML + CSS + JS, sem build) publicado com GitHub Pages.

## Como atualizar

### Fotos
Coloque as fotos em `assets/fotos/` com estes nomes (JPG, de preferência na vertical, até ~400 KB cada):

| Arquivo | Onde aparece |
|---|---|
| `hero.jpg` | Topo do site (formato arco, vertical 3:4) |
| `perfil.jpg` | Seção "Sobre mim" (retrato) |
| `sessao-1.jpg` | Seção "Para quem é" |
| `galeria-1.jpg` … `galeria-4.jpg` | Galeria "O shiatsu em imagens" (vertical 4:5) |

Se uma foto não existir, o site mostra um placeholder discreto no lugar.

### Avaliações do Google
Edite `reviews.js` e cole as avaliações reais (nome, data, texto). O carrossel aparece automaticamente.

### Domínio próprio
1. Crie um arquivo `CNAME` na raiz com o domínio (ex.: `igorventurini.com.br`).
2. No registro do domínio, aponte:
   - Registros `A` do domínio raiz para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` de `www` para `daniel-cury.github.io`
3. Em *Settings → Pages* do repositório, informe o domínio e marque **Enforce HTTPS**.
