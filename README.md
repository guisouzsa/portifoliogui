# Portfólio — Guilherme Rodrigues

Site de portfólio de **Guilherme Rodrigues de Souza** (guisouzsa): apresenta projetos, tecnologias, certificados e um formulário de contato.

Repositório: <https://github.com/guisouzsa/portifoliogui>

## Stack

- [Astro](https://astro.build/) (páginas estáticas)
- [Tailwind CSS 4](https://tailwindcss.com/) via plugin do Vite
- [GSAP](https://gsap.com/) para animações e [three](https://threejs.org/) para o elemento 3D
- Formulário de contato via [Formspree](https://formspree.io/)

## Projetos apresentados

| Projeto | Repositório |
|---|---|
| Votus | <https://github.com/NotCrazyDog-hub/votus-general-api> (API) |
| Medly | <https://github.com/guisouzsa/MEDLY> |
| JURIS.CODE | <https://github.com/guisouzsa/JURIS.CODE> |
| BM Digital | <https://bmoreiradigital.com> |
| Atlas | <https://github.com/guisouzsa/PORTRAITOFALADYONFIRE/tree/feat/atlas/Atlas/atlas> |
| FitBox | <https://github.com/guisouzsa/fitbox> |
| Faz Minha Música | <https://github.com/guisouzsa/MusicGenerate> |

## Como rodar

Requisitos: Node.js 20+ e npm.

```bash
npm install
cp .env.example .env     # defina PUBLIC_FORMSPREE_ENDPOINT
npm run dev              # http://localhost:4321
```

| Comando | Ação |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run preview` | Serve o build localmente |

### Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `PUBLIC_FORMSPREE_ENDPOINT` | URL do formulário no Formspree (`https://formspree.io/f/<id>`) |

## Estrutura

```
src/
  components/   CertificateArchive, ContactForm, OrbitalMark, TechnologyExplorer
  data/         projects.ts e certificates.ts (conteúdo do site)
  layouts/      layouts compartilhados
  pages/        index.astro e projetos/[slug].astro
  scripts/      scripts de interação (reveal, etc.)
  styles/       estilos globais
public/         vídeo de demonstração e certificado em PDF
```

Mais detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Contato

- LinkedIn: <https://linkedin.com/in/guilherme-rodrigues-9487a4417>
- Instagram: <https://instagram.com/guilhermesouzsa>
- GitHub: <https://github.com/guisouzsa>
