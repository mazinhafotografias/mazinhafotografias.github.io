# Mazinha Fotografias

Site da fotógrafa Mazinha (Quixadá-CE): https://mazinhafotografias.com.br

Feito com Vue 3 + Vite e hospedado no GitHub Pages.

## Como publicar

Basta dar **push no branch `main`**. O GitHub Actions (`.github/workflows/deploy.yml`)
faz o build e publica no branch `gh-pages` sozinho, em 1 a 2 minutos.
Para acompanhar, abra a aba **Actions** do repositório.

> Ainda dá para publicar manualmente com `npm run deploy`, mas não é mais necessário.

## Rodar no computador

```bash
npm install
npm run dev       # abre o site em http://localhost:5173
npm run build     # gera a versão final em dist/
```

## Fotos

- Coloque as fotos em `src/assets/<álbum>/` (ex.: `src/assets/casamento/`). Todas as fotos da
  pasta aparecem no álbum, em ordem de nome (foto1, foto2, ..., foto10). Não precisa mexer em código.
- Título, texto e capa de cada álbum ficam em `src/data/albuns-info.js`. Álbum com a pasta vazia
  fica escondido do site sozinho e aparece quando a pasta ganhar fotos.
- As fotos de capa dos álbuns também aparecem no topo da página inicial.
- Antes de todo build, `scripts/otimizar-imagens.mjs` reduz automaticamente as fotos
  grandes (até 1920 px no lado maior). Pode mandar a foto original da câmera.
- Para otimizar sem fazer build: `npm run otimizar` (e depois faça commit das fotos já reduzidas).

## Onde mudar cada coisa

| O quê | Arquivo |
|---|---|
| WhatsApp, e-mail, endereço, redes sociais | `src/data/contato.js` |
| Álbuns (título, texto, capa) | `src/data/albuns-info.js` |
| Depoimentos na página inicial | `src/data/depoimentos.js` |
| Título e descrição de cada página (Google e WhatsApp) | `src/data/paginas.js` |
| Dados da empresa para o Google | `index.html` (bloco `application/ld+json`) |

No build, `scripts/gerar-paginas.mjs` cria um HTML para cada página (`/sobre`, `/trabalhos/abc`...),
além do `sitemap.xml` e do `robots.txt`. Os links antigos com `#` (ex.: `/#/sobre`) continuam funcionando.

## Domínio

- `mazinhafotografias.com.br` está registrado no Registro.br. **Renovar antes de 04/08/2027.**
- O arquivo `public/CNAME` mantém o domínio configurado a cada publicação. Não apague esse arquivo.
- DNS (no Registro.br): registros A para 185.199.108.153, .109.153, .110.153 e .111.153,
  e `www` como CNAME para `mazinhafotografias.github.io`.
