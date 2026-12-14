# Arquitetura

## Visão geral

Site estático gerado pelo Astro. Todo o conteúdo vem de arquivos TypeScript em `src/data/`, então não há banco de dados nem back-end próprio.

## Fluxo de páginas

- `src/pages/index.astro`: página inicial (apresentação, tecnologias, projetos, certificados e contato).
- `src/pages/projetos/[slug].astro`: página dinâmica de cada projeto. Os `slug` vêm de `src/data/projects.ts` (por exemplo `votus`, `medly`, `juris-code`, `bm-digital`, `atlas`).

## Como adicionar um projeto

1. Abra `src/data/projects.ts` e inclua um novo objeto com `slug`, `title`, `description`, seções e links.
2. Rode `npm run build`: a rota `/projetos/<slug>` é gerada automaticamente.

## Como adicionar um certificado

Inclua o item em `src/data/certificates.ts`. O componente `CertificateArchive.astro` renderiza a lista. Arquivos PDF ficam em `public/`.

## Componentes

| Componente | Função |
|---|---|
| `TechnologyExplorer.astro` | Explorador interativo de tecnologias |
| `CertificateArchive.astro` | Arquivo de certificados |
| `OrbitalMark.astro` | Marca animada |
| `ContactForm.astro` | Formulário que envia para o Formspree |

## Deploy

O comando `npm run build` produz `dist/`, que pode ser publicado em qualquer hospedagem de arquivos estáticos (Vercel, Netlify, GitHub Pages). Defina `PUBLIC_FORMSPREE_ENDPOINT` no ambiente de build.
