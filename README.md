# Portfólio V2 — Jonann Victor

Reconstrução completa do portfólio, focada em parecer um produto — não um template.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Status atual

Em construção por etapas. Implementado e no ar em https://jonannvictor.github.io/Portifolio/ :

- Hero
- Navbar (fixa, com seção ativa e menu mobile)
- Projects (MedFlow, CRM Hineni, Jarvs Prospect, Autopilot, DevClub, VivaMart, DropHouse, Jarvis Trader, Hineni, Studio 97)
- Process
- WhyWorkWithMe
- Footer / Contact
- Loader, ScrollProgress e CustomCursor

Último commit verificado: 716b525, 2026-12-02T22:31:51Z — "content: mark Hineni projects confidential".

Não há uma seção "About" separada — o equivalente atual é Process + WhyWorkWithMe.

## Rodando localmente

```
npm install
npm run dev
```

Abra http://localhost:5173.

## Estrutura

```
src/
  App.tsx
  components/
    Hero/
    Navbar/
    Projects/
    Process/
    WhyWorkWithMe/
    Footer/
    Loader/
    ScrollProgress/
    CustomCursor/
  data/
    profile.ts
    projects.ts
  lib/
    cn.ts
    url.ts
public/
  resume.pdf
  projects/
```

## Pendências antes do deploy

- Nenhuma pendência conhecida: `public/resume.pdf` já existe no repositório (153.898 bytes) e o botão "Download Resume" aponta para ele via `withBase(profile.resumeUrl)`.
- Os projetos da Hineni (CRM, Jarvs Prospect, Autopilot) são apresentados no site como "Confidential project" — sem link externo que exija login.
