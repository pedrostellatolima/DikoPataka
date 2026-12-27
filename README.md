# Diko Pataka — Site

Site institucional da **Diko Pataka**, escola de berçário e educação infantil no Brooklin, São Paulo.

🔗 **dikopataka.com.br**

## Estrutura

| Arquivo | Descrição |
|---|---|
| `index.html` | Home, com CSS e JavaScript próprios |
| `bercario/` `educacao-infantil/` `ingles/` `nossa-jornada/` | Páginas internas, uma pasta com `index.html` para cada |
| `paginas.css` / `paginas.js` | Estilo e comportamento das páginas internas |
| `_redirects` | Redirecionamentos 301 dos endereços antigos |
| `fotos-site/` | Fotos da escola usadas nas seções |
| `diko-drone-hero.mp4` | Vídeo aéreo exibido no topo |
| `FachadaDiko-1.png` | Imagem de espera do vídeo e prévia em redes sociais |
| `logo-redondo.png` | Logo (cabeçalho, rodapé e ícone da aba) |
| `robots.txt` / `sitemap.xml` | Arquivos de indexação para buscadores |

## Como editar

A home está em `index.html` e cada página interna na sua pasta. Menu e rodapé se repetem
em todas: ao mudar um, mude nas cinco. Alterações enviadas para a branch `main` são publicadas
automaticamente pelo Cloudflare Pages, sem nenhum passo extra.

## Tecnologia

HTML, CSS e JavaScript puros. As únicas dependências são carregadas por CDN:
Google Fonts (DM Sans, Archivo, Caveat) e GSAP com ScrollTrigger para as animações.
