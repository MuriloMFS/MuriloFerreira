import type { LocalizedText } from "~/composables/useLocale";

export type ProjectCategory = "security" | "fullstack" | "games";

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  period: LocalizedText;
  badge: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  icon: "git" | "shield" | "brain" | "browser" | "globe" | "gamepad" | "network" | "finance" | "radio";
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  current?: boolean;
  bullets: LocalizedText[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  period: LocalizedText;
  course: LocalizedText;
  institution: string;
  location: LocalizedText;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: "Murilo Ferreira",
  fullName: "Murilo Ferreira",
  handle: "murilo.dev",
  phone: "(15) 98104-0567",
  location: {
    "pt-br": "Votorantim, SP — Brasil",
    "en-us": "Votorantim, SP — Brazil",
  },
  email: "muriloferreira.santos1@gmail.com",
  github: "https://github.com/MuriloMFS",
  linkedin: "https://www.linkedin.com/in/muriloferreiradev",
  whatsapp: "https://wa.me/5515981040567",
  instagram: "https://www.instagram.com/murilo.ferreira._/",
};

export const UI_COPY = {
  nav: {
    about: { "pt-br": "Sobre", "en-us": "About" },
    projects: { "pt-br": "Projetos", "en-us": "Projects" },
    skills: { "pt-br": "Stack & Security", "en-us": "Stack & Security" },
    experience: { "pt-br": "Experiência", "en-us": "Experience" },
    cv: { "pt-br": "Currículo", "en-us": "Resume" },
  },
  hero: {
    status: {
      "pt-br": "Full Stack Engineer na MAD · AppSec & Pentest",
      "en-us": "Full-Stack Engineer at MAD · AppSec & Pentest",
    },
    role: {
      "pt-br": "Engenheiro de Software Full Stack Sênior & Pentester",
      "en-us": "Senior Full-Stack Software Engineer & Pentester",
    },
    bio: {
      "pt-br":
        "Desenvolvedor Full Stack Sênior com 7 anos de experiência construindo aplicações web e soluções escaláveis. Especializado em Front-End com sólida atuação Back-End em TypeScript, React, Vue.js, Node.js e NestJS — unindo arquitetura de software, APIs, bancos de dados e segurança ofensiva de aplicações.",
      "en-us":
        "Senior Full-Stack Software Engineer with 7 years of experience building web applications and scalable solutions. Specialized in Front-End with solid Back-End expertise across TypeScript, React, Vue.js, Node.js, and NestJS — combining software architecture, APIs, databases, and offensive application security.",
    },
    ctaProjects: {
      "pt-br": "Explorar projetos",
      "en-us": "Explore projects",
    },
    ctaCv: {
      "pt-br": "Ver Currículo",
      "en-us": "View Resume",
    },
    metrics: [
      {
        label: { "pt-br": "Experiência", "en-us": "Experience" },
        value: { "pt-br": "7 anos em Engenharia de Software", "en-us": "7 yrs in Software Engineering" },
      },
      {
        label: { "pt-br": "Atuação atual", "en-us": "Current role" },
        value: { "pt-br": "Full Stack · MAD (Mobile App Defense)", "en-us": "Full-Stack · MAD (Mobile App Defense)" },
      },
      {
        label: { "pt-br": "Especialidades", "en-us": "Focus areas" },
        value: { "pt-br": "TS · React/Vue · Node/NestJS · AppSec", "en-us": "TS · React/Vue · Node/NestJS · AppSec" },
      },
    ],
  },
  projects: {
    sectionCode: "01 // PROJECTS",
    title: { "pt-br": "Projetos", "en-us": "Projects" },
    subtitle: {
      "pt-br":
        "Produtos full-stack, ferramentas open-source, laboratórios de segurança de aplicações e projetos web interativos.",
      "en-us":
        "Full-stack products, open-source developer tools, web application security labs, and interactive web projects.",
    },
    filters: {
      all: { "pt-br": "Todos", "en-us": "All" },
      security: { "pt-br": "Segurança & Ferramentas", "en-us": "Security & Tools" },
      fullstack: { "pt-br": "Full-Stack", "en-us": "Full-Stack" },
      games: { "pt-br": "Jogos & Web", "en-us": "Games & Web" },
    },
    detailsBtn: { "pt-br": "Detalhes", "en-us": "Details" },
    liveBtn: { "pt-br": "Acessar", "en-us": "Visit" },
    repoBtn: { "pt-br": "GitHub", "en-us": "GitHub" },
    highlightsTitle: { "pt-br": "Principais recursos", "en-us": "Key highlights" },
    closeBtn: { "pt-br": "Fechar", "en-us": "Close" },
  },
  skills: {
    sectionCode: "02 // STACK & SECURITY",
    title: { "pt-br": "Stack & Segurança", "en-us": "Stack & Security" },
    subtitle: {
      "pt-br":
        "Tecnologias, práticas de segurança ofensiva e ferramentas de infraestrutura usadas no dia a dia.",
      "en-us":
        "Technologies, offensive security practices, and infrastructure tools used day to day.",
    },
  },
  experience: {
    sectionCode: "03 // EXPERIENCE",
    title: { "pt-br": "Experiência & Formação", "en-us": "Experience & Education" },
    subtitle: {
      "pt-br":
        "7 anos atuando em aplicações web críticas, plataformas de jogos em escala e segurança de aplicações.",
      "en-us":
        "7 years delivering mission-critical web apps, high-scale game platforms, and application security.",
    },
    currentBadge: { "pt-br": "Atual", "en-us": "Current" },
    educationTitle: { "pt-br": "Formação Acadêmica", "en-us": "Education" },
    languagesTitle: { "pt-br": "Idiomas", "en-us": "Languages" },
    softSkillsTitle: { "pt-br": "Competências", "en-us": "Soft Skills" },
  },
  cv: {
    title: { "pt-br": "Currículo", "en-us": "Resume" },
    printBtn: { "pt-br": "Imprimir / Salvar PDF", "en-us": "Print / Save PDF" },
    summaryTitle: { "pt-br": "Resumo Profissional", "en-us": "Professional Summary" },
    summaryText: {
      "pt-br":
        "Desenvolvedor Full Stack Sênior com 7 anos de experiência no desenvolvimento de aplicações web e soluções escaláveis. Especializado em Front-End, com experiência sólida em Back-End e domínio de JavaScript, TypeScript, React, Vue.js, Node.js e NestJS. Atuação com arquitetura de software, APIs, bancos de dados, integrações e segurança.",
      "en-us":
        "Senior Full-Stack Developer with 7 years of experience building web applications and scalable solutions. Specialized in Front-End development, with solid Back-End experience and strong knowledge of JavaScript, TypeScript, React, Vue.js, Node.js, and NestJS. Experienced in software architecture, APIs, databases, integrations, and application security.",
    },
    languages: {
      "pt-br": "Português (Fluente) · Inglês (Avançado) · Espanhol (Básico)",
      "en-us": "Portuguese (Fluent) · English (Advanced) · Spanish (Basic)",
    },
    softSkills: {
      "pt-br": "Comunicação, paciência e experiência em mentoria de novos desenvolvedores.",
      "en-us": "Communication, patience, and experience mentoring new developers.",
    },
  },
  footer: {
    builtWith: {
      "pt-br": "Nuxt 3 & Tailwind CSS",
      "en-us": "Nuxt 3 & Tailwind CSS",
    },
  },
};

// ============================================================================
// PROJETOS — Todos unificados no mesmo padrão visual.
// Para adicionar um novo projeto, basta inserir um objeto neste array.
// ============================================================================
export const PROJECTS: PortfolioProject[] = [
  {
    id: "aurora",
    title: "Aurora",
    category: "fullstack",
    period: { "pt-br": "2026 — atual", "en-us": "2026 — Present" },
    icon: "radio",
    badge: { "pt-br": "Comunidades · Voz & Chat", "en-us": "Communities · Voice & Chat" },
    summary: {
      "pt-br":
        "Plataforma de comunidades desktop-first com chat em tempo real via WebSocket, voz, vídeo e compartilhamento de tela sobre LiveKit.",
      "en-us":
        "Desktop-first community platform with real-time WebSocket chat, voice, video, and screen sharing powered by LiveKit.",
    },
    details: {
      "pt-br":
        "App desktop leve construído com Tauri 2 e React, integrado a uma API e gateway WebSocket próprios em Node.js/TypeScript e servidor de mídia LiveKit com retransmissão TURN, canais de texto/voz, permissões e atualizações automáticas.",
      "en-us":
        "Lightweight desktop application built with Tauri 2 and React, backed by a custom Node.js/TypeScript API & WebSocket gateway, LiveKit media server with TURN relay, text/voice channels, permissions, and auto-updates.",
    },
    highlights: [
      { "pt-br": "App desktop leve em Tauri 2 + React com auto-update assinado", "en-us": "Lightweight Tauri 2 + React desktop app with signed auto-updates" },
      { "pt-br": "Voz, vídeo e compartilhamento de tela em baixa latência via LiveKit + TURN", "en-us": "Low-latency voice, video & screen sharing via LiveKit + TURN" },
      { "pt-br": "Gateway WebSocket próprio em produção em aurora.muriloferreira.dev", "en-us": "Custom WebSocket gateway live at aurora.muriloferreira.dev" },
    ],
    stack: ["TypeScript", "Tauri 2", "React", "WebSocket", "LiveKit", "Node.js"],
    liveUrl: "https://aurora.muriloferreira.dev/",
  },
  {
    id: "trackfinances",
    title: "Trackfinances",
    category: "fullstack",
    period: { "pt-br": "jun. 2024 — atual", "en-us": "Jun 2024 — Present" },
    icon: "finance",
    badge: { "pt-br": "SaaS Full-Stack", "en-us": "Full-Stack SaaS" },
    summary: {
      "pt-br":
        "Sistema completo de gestão financeira pessoal com controle de contas, despesas, painéis e integrações.",
      "en-us":
        "Personal finance management system with account tracking, expenses, analytics dashboards, and integrations.",
    },
    details: {
      "pt-br":
        "Plataforma em produção voltada à organização financeira pessoal, com painel web, API dedicada em NestJS/Node.js, banco de dados, cache e deploy containerizado.",
      "en-us":
        "Production platform for personal financial management featuring a web control panel, dedicated NestJS/Node.js API, database persistence, caching, and containerized deployment.",
    },
    highlights: [
      { "pt-br": "Aplicação em produção disponível em trackfinances.net", "en-us": "Live production application at trackfinances.net" },
      { "pt-br": "Arquitetura Full-Stack escalável com API dedicada e Docker", "en-us": "Scalable Full-Stack architecture with dedicated API & Docker" },
    ],
    stack: ["TypeScript", "NestJS", "Node.js", "MongoDB", "Redis", "Docker"],
    liveUrl: "https://trackfinances.net",
  },
  {
    id: "vulnshop",
    title: "VulnShop",
    category: "security",
    period: { "pt-br": "ago. 2026 — atual", "en-us": "Aug 2026 — Present" },
    icon: "shield",
    badge: { "pt-br": "Laboratório AppSec", "en-us": "AppSec Lab" },
    summary: {
      "pt-br":
        "Laboratório prático deliberadamente vulnerável para treino de segurança em aplicações web e APIs.",
      "en-us":
        "Deliberately vulnerable hands-on lab for practicing web application and API security.",
    },
    details: {
      "pt-br":
        "E-commerce containerizado desenvolvido para explorar e remediar falhas reais do OWASP Top 10 — incluindo SQLi, XSS, Broken Auth, IDOR, upload inseguro, XXE/XPath e GraphQL — com ambiente de atacante isolado.",
      "en-us":
        "Containerized e-commerce lab designed to exploit and remediate real OWASP Top 10 flaws — including SQLi, XSS, Broken Auth, IDOR, insecure file uploads, XXE/XPath, and GraphQL — with an isolated attacker setup.",
    },
    highlights: [
      { "pt-br": "Cobertura prática de OWASP Top 10 e segurança de APIs", "en-us": "Hands-on OWASP Top 10 & API security scenarios" },
      { "pt-br": "REST + GraphQL + MySQL 8 orquestrados com Docker Compose", "en-us": "REST + GraphQL + MySQL 8 orchestrated with Docker Compose" },
    ],
    stack: ["AppSec", "OWASP", "Node.js", "Express", "React", "MySQL", "Docker"],
    githubUrl: "https://github.com/MuriloMFS/Vulnshop",
  },
  {
    id: "polvo",
    title: "Polvo",
    category: "security",
    period: { "pt-br": "jan. 2026 — atual", "en-us": "Jan 2026 — Present" },
    icon: "git",
    badge: { "pt-br": "Open-Source Tool", "en-us": "Open-Source Tool" },
    summary: {
      "pt-br":
        "Cliente Git visual local, leve e open-source criado para reproduzir as funcionalidades do GitKraken.",
      "en-us":
        "Local, lightweight open-source visual Git client aimed at recreating GitKraken's features.",
    },
    details: {
      "pt-br":
        "Aplicação multiplataforma (Linux, Windows e macOS) sem conta e sem telemetria. Entrega grafo de commits virtualizado, staging por linha/hunk, resolução de conflitos em 3 painéis, rebase interativo por drag-and-drop e undo/redo real.",
      "en-us":
        "Cross-platform desktop client (Linux, Windows, macOS) with no account or telemetry. Features a virtualized commit graph, line/hunk staging, 3-pane conflict editor, drag-and-drop interactive rebase, and full Git undo/redo.",
    },
    highlights: [
      { "pt-br": "Grafo virtualizado, staging por linha e editor de conflitos em 3 painéis", "en-us": "Virtualized commit graph, line staging & 3-pane conflict editor" },
      { "pt-br": "Open-source multiplataforma para Linux, Windows e macOS", "en-us": "Cross-platform open-source build for Linux, Windows & macOS" },
    ],
    stack: ["Python", "JavaScript", "HTML/CSS", "Git", "Desktop"],
    githubUrl: "https://github.com/MuriloMFS/polvo",
  },
  {
    id: "netmonitor",
    title: "NetMonitor",
    category: "security",
    period: { "pt-br": "mar. 2026 — atual", "en-us": "Mar 2026 — Present" },
    icon: "network",
    badge: { "pt-br": "Network Security", "en-us": "Network Security" },
    summary: {
      "pt-br":
        "Sistema em Python para monitoramento contínuo de redes privadas, dispositivos conectados e visibilidade de LAN.",
      "en-us":
        "Python-based system for continuous monitoring of private networks, connected devices, and LAN visibility.",
    },
    details: {
      "pt-br":
        "Ferramenta self-hosted com painel web em tempo real e autenticação para acompanhar ativos da rede local, status de conectividade e histórico de dispositivos.",
      "en-us":
        "Self-hosted tool with a real-time authenticated web dashboard for tracking local network assets, connectivity health, and device history.",
    },
    highlights: [
      { "pt-br": "Descoberta e monitoramento contínuo de hosts na LAN", "en-us": "Continuous LAN host discovery & monitoring" },
      { "pt-br": "Painel web leve com acesso protegido por senha", "en-us": "Lightweight password-protected web dashboard" },
    ],
    stack: ["Python", "Networking", "Linux", "Self-Hosted"],
    githubUrl: "https://github.com/MuriloMFS/NetMonitor",
  },
  {
    id: "pluma",
    title: "Pluma",
    category: "security",
    period: { "pt-br": "2026 — atual", "en-us": "2026 — Present" },
    icon: "browser",
    badge: { "pt-br": "Browser em Rust", "en-us": "Rust Browser" },
    summary: {
      "pt-br":
        "Navegador leve em Rust focado em baixo consumo de RAM, privacidade e bloqueio nativo de anúncios e rastreadores.",
      "en-us":
        "Lightweight Rust browser focused on low RAM usage, privacy, and built-in ad/tracker blocking.",
    },
    details: {
      "pt-br":
        "Arquitetura modular em Rust com motor de políticas adaptativas de ciclo de vida das abas, medição de memória por árvore de processos, bloqueador com 10 listas (EasyList, uBlock, AdGuard), espaços isolados e cofre cifrado local.",
      "en-us":
        "Modular Rust architecture featuring an adaptive tab lifecycle engine, process-tree memory probing, 10-list ad/tracker shield (EasyList, uBlock, AdGuard), isolated workspaces, and an encrypted local vault.",
    },
    highlights: [
      { "pt-br": "Crates modulares em Rust (tab-policy, memory-probe, shield)", "en-us": "Modular Rust crates (tab-policy, memory-probe, shield)" },
      { "pt-br": "Espaços isolados, tela dividida e bloqueador nativo", "en-us": "Isolated workspaces, split view & native adblock shield" },
    ],
    stack: ["Rust", "WebView2", "Win32", "Adblock-Rust", "Privacy"],
  },
  {
    id: "sinapse",
    title: "Sinapse",
    category: "fullstack",
    period: { "pt-br": "2026 — atual", "en-us": "2026 — Present" },
    icon: "brain",
    badge: { "pt-br": "Plataforma Full-Stack", "en-us": "Full-Stack Platform" },
    summary: {
      "pt-br":
        "Plataforma web de treino cognitivo com 7 jogos rápidos, gráficos de evolução, streak diário e PostgreSQL.",
      "en-us":
        "Cognitive training web platform with 7 fast-paced games, progress charts, daily streaks, and PostgreSQL.",
    },
    details: {
      "pt-br":
        "Reúne Teste de Stroop, Tabela de Schulte, Sequência de Memória, Memória de Números, Cálculo Mental, Tempo de Reação e Ache o Diferente, com autenticação própria (scrypt + sessão HTTP-only) e persistência em PostgreSQL 17.",
      "en-us":
        "Includes Stroop Test, Schulte Table, Memory Sequence, Number Memory, Mental Math, Reaction Time, and Odd One Out, backed by self-hosted scrypt authentication and PostgreSQL 17 persistence.",
    },
    highlights: [
      { "pt-br": "7 jogos cognitivos com métricas de velocidade e precisão", "en-us": "7 cognitive games with speed & accuracy telemetry" },
      { "pt-br": "Autenticação própria com scrypt + PostgreSQL 17 em Docker", "en-us": "Self-hosted scrypt auth + PostgreSQL 17 in Docker" },
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/MuriloMFS/sinapse",
  },
  {
    id: "exchange-rate",
    title: "Exchange Rate",
    category: "games",
    period: { "pt-br": "2024", "en-us": "2024" },
    icon: "globe",
    badge: { "pt-br": "Web App", "en-us": "Web App" },
    summary: {
      "pt-br":
        "Conversor de moedas em tempo real pensado para viajantes acompanharem gastos na moeda nativa.",
      "en-us":
        "Real-time currency converter built to help travelers track spending in their native currency.",
    },
    details: {
      "pt-br":
        "Interface rápida e responsiva integrada a APIs de câmbio em tempo real para conversão instantânea durante viagens.",
      "en-us":
        "Fast, responsive interface integrated with live exchange-rate APIs for instant currency conversion on the go.",
    },
    highlights: [
      { "pt-br": "Cotações atualizadas em tempo real", "en-us": "Live exchange rates" },
      { "pt-br": "Online e pronto para testar na Vercel", "en-us": "Live and ready to test on Vercel" },
    ],
    stack: ["Vue.js", "JavaScript", "REST API"],
    liveUrl: "https://exchange-rate-omega.vercel.app/",
  },
  {
    id: "mines-game",
    title: "Mines Game",
    category: "games",
    period: { "pt-br": "2024", "en-us": "2024" },
    icon: "gamepad",
    badge: { "pt-br": "Jogo Web", "en-us": "Web Game" },
    summary: {
      "pt-br":
        "Implementação web interativa de mecânica estilo Mines com multiplicadores e animações fluidas.",
      "en-us":
        "Interactive web implementation of a Mines-style game with multipliers and smooth animations.",
    },
    details: {
      "pt-br":
        "Estudo prático de mecânica de probabilidade, gerenciamento de estado de grade e UX responsiva no navegador.",
      "en-us":
        "Hands-on study of probability mechanics, grid state management, and responsive browser game UX.",
    },
    highlights: [
      { "pt-br": "Lógica de grade e multiplicadores em tempo real", "en-us": "Real-time grid & multiplier logic" },
    ],
    stack: ["TypeScript", "JavaScript", "Web Game"],
    liveUrl: "https://mines-game-nu.vercel.app/",
  },
  {
    id: "slot-game",
    title: "Slot Game",
    category: "games",
    period: { "pt-br": "2024", "en-us": "2024" },
    icon: "gamepad",
    badge: { "pt-br": "Jogo Web", "en-us": "Web Game" },
    summary: {
      "pt-br":
        "Protótipo interativo de Slot Machine web focado em animações de rolos e avaliação de combinações.",
      "en-us":
        "Interactive web Slot Machine prototype focused on reel animations and payline evaluation.",
    },
    details: {
      "pt-br":
        "Projeto interativo explorando loops de animação, detecção de combinações e feedback visual responsivo.",
      "en-us":
        "Interactive project exploring animation loops, payline detection, and responsive visual feedback.",
    },
    highlights: [
      { "pt-br": "Animações fluidas e avaliação de linhas", "en-us": "Smooth animations & payline evaluation" },
    ],
    stack: ["JavaScript", "Canvas/Web", "CSS"],
    liveUrl: "https://slot-game-three.vercel.app/",
  },
  {
    id: "space-invaders",
    title: "Space Invaders",
    category: "games",
    period: { "pt-br": "2024", "en-us": "2024" },
    icon: "gamepad",
    badge: { "pt-br": "Arcade 2D", "en-us": "2D Arcade" },
    summary: {
      "pt-br":
        "Recriação do clássico arcade Space Invaders rodando direto no navegador.",
      "en-us":
        "Browser recreation of the classic Space Invaders arcade game.",
    },
    details: {
      "pt-br":
        "Implementação de game loop, detecção de colisão 2D, ondas progressivas de inimigos e controles por teclado.",
      "en-us":
        "Custom game loop, 2D collision detection, progressive enemy waves, and keyboard controls.",
    },
    highlights: [
      { "pt-br": "Game loop e colisões 2D em JavaScript puro", "en-us": "2D game loop & collision logic in JavaScript" },
    ],
    stack: ["JavaScript", "HTML5", "2D Game"],
    liveUrl: "https://space-invaders-green-omega.vercel.app/",
  },
  {
    id: "memory-match",
    title: "Memory Match",
    category: "games",
    period: { "pt-br": "2024", "en-us": "2024" },
    icon: "gamepad",
    badge: { "pt-br": "Jogo Web", "en-us": "Web Game" },
    summary: {
      "pt-br":
        "Jogo da memória interativo com foco em simplicidade, cartas animadas e experiência acessível.",
      "en-us":
        "Interactive memory matching game focused on simplicity, animated cards, and accessibility.",
    },
    details: {
      "pt-br":
        "Tabuleiro embaralhado dinamicamente com animações de virada e interface responsiva.",
      "en-us":
        "Dynamically shuffled board with flip animations and responsive layout.",
    },
    highlights: [
      { "pt-br": "Interface leve e responsiva", "en-us": "Lightweight responsive interface" },
    ],
    stack: ["JavaScript", "CSS", "Web Game"],
    liveUrl: "https://memory-match-game-jet.vercel.app/",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "security",
    code: "SEC",
    title: { "pt-br": "Segurança Ofensiva & AppSec", "en-us": "Offensive Security & AppSec" },
    subtitle: {
      "pt-br": "Segurança de aplicações web e APIs, análise ofensiva e boas práticas defensivas.",
      "en-us": "Web & API application security, offensive analysis, and defensive engineering.",
    },
    items: [
      "Application Security",
      "OWASP Top 10",
      "Web & API Pentesting",
      "Burp Suite",
      "Nmap & Recon",
      "SQLi / XSS / SSRF / IDOR",
      "Auth & Session Security",
      "Linux & Networking",
    ],
  },
  {
    id: "engineering",
    code: "DEV",
    title: { "pt-br": "Engenharia Full-Stack", "en-us": "Full-Stack Engineering" },
    subtitle: {
      "pt-br": "Especialização em Front-End com atuação sólida em Back-End, APIs e desktop.",
      "en-us": "Front-End specialization paired with solid Back-End, APIs, and desktop apps.",
    },
    items: [
      "TypeScript",
      "JavaScript",
      "React.js",
      "Vue.js",
      "Node.js",
      "NestJS",
      "Express.js",
      "Java",
      "Python",
      "Rust",
      "Ruby on Rails",
      "Electron",
      "Pixi.js",
    ],
  },
  {
    id: "infra",
    code: "OPS",
    title: { "pt-br": "Infra, Ferramentas & Práticas", "en-us": "Infra, Tools & Practices" },
    subtitle: {
      "pt-br": "Containers, servidores, bancos de dados, arquitetura limpa e metodologias ágeis.",
      "en-us": "Containers, servers, databases, clean architecture, and agile delivery.",
    },
    items: [
      "Docker",
      "Nginx",
      "PostgreSQL / MySQL / MongoDB",
      "Tailwind CSS",
      "Git & GitHub",
      "Resend & Postmark",
      "Figma",
      "Clean Code",
      "Scrum & Kanban",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mad",
    period: { "pt-br": "set. 2025 — atual", "en-us": "Sep 2025 — Present" },
    role: {
      "pt-br": "Full Stack Software Engineer",
      "en-us": "Full-Stack Software Engineer",
    },
    company: "MAD - Mobile App Defense",
    location: { "pt-br": "São Paulo", "en-us": "São Paulo, Brazil" },
    current: true,
    bullets: [
      {
        "pt-br":
          "Responsável pelo desenvolvimento e gerenciamento das aplicações front-end e back-end da empresa.",
        "en-us":
          "Responsible for the development and management of the company's front-end and back-end applications.",
      },
    ],
    tags: ["TypeScript", "React", "Node.js", "NestJS", "AppSec"],
  },
  {
    id: "jogo-global",
    period: { "pt-br": "mai. 2022 — jan. 2026", "en-us": "May 2022 — Jan 2026" },
    role: {
      "pt-br": "Desenvolvedor Front-end Sênior de Jogos",
      "en-us": "Senior Front-End Game Developer",
    },
    company: "Jogo Global",
    location: { "pt-br": "Florianópolis", "en-us": "Florianópolis, Brazil" },
    bullets: [
      {
        "pt-br":
          "Participação na entrega de mais de 100 jogos de cassino para grandes empresas.",
        "en-us":
          "Contributed to the delivery of more than 100 casino games for major companies.",
      },
      {
        "pt-br":
          "Responsável pelo desenvolvimento de funcionalidades-chave, incluindo um sistema completo de Free Plays.",
        "en-us":
          "Developed key features, including a complete Free Plays system.",
      },
    ],
    tags: ["TypeScript", "Vue.js", "React", "Pixi.js"],
  },
  {
    id: "solvian",
    period: { "pt-br": "mar. 2021 — mai. 2022", "en-us": "Mar 2021 — May 2022" },
    role: {
      "pt-br": "Analista Júnior",
      "en-us": "Junior Analyst",
    },
    company: "Solvian",
    location: { "pt-br": "Campinas, SP", "en-us": "Campinas, Brazil" },
    bullets: [
      {
        "pt-br":
          "Análise e desenvolvimento de dashboard para receber dados de sensores e apresentá-los aos clientes.",
        "en-us":
          "Analyzed and developed a dashboard to receive sensor data and present it to customers.",
      },
    ],
    tags: ["Vue.js", "Ruby on Rails", "IoT", "Dashboards"],
  },
  {
    id: "eds",
    period: { "pt-br": "abr. 2018 — fev. 2020", "en-us": "Apr 2018 — Feb 2020" },
    role: {
      "pt-br": "Estagiário Java",
      "en-us": "Java Intern",
    },
    company: "EDS Sistemas",
    location: { "pt-br": "Votorantim, SP", "en-us": "Votorantim, Brazil" },
    bullets: [
      {
        "pt-br":
          "Estudo e desenvolvimento de um sistema de gestão de horas em uma plataforma Java.",
        "en-us":
          "Studied and developed a time management system using the Java platform.",
      },
    ],
    tags: ["Java", "SQL"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "facens",
    period: { "pt-br": "jan. 2019 — jul. 2022", "en-us": "Jan 2019 — Jul 2022" },
    course: {
      "pt-br": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      "en-us": "Associate Degree in Systems Analysis and Development",
    },
    institution: "Facens",
    location: { "pt-br": "Sorocaba, SP", "en-us": "Sorocaba, Brazil" },
  },
];
