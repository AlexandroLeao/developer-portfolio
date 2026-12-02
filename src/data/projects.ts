
export type Language = 'pt' | 'en'

type TranslatedText = Record<Language, string>

export type Project = {
  id: string
  name: string
  nameTranslations?: TranslatedText
  year: number
  image: string
  imageSrcSet: string
  imageAlt: TranslatedText
  description: TranslatedText
  technologies: string[]
  stackFileCounts: Record<string, number>
  stackUsage: Record<string, TranslatedText>
  stackSnapshot?: TranslatedText
  githubUrl: string
  liveUrl?: string
  details: {
    features: TranslatedText[]
    architecture: TranslatedText
    challenges: TranslatedText
    practices: TranslatedText
    visualReferences?: TranslatedText[]
    engineeringLabs?: TranslatedText[]
  }
}

export const projects: Project[] = [
  {
    id: 'ami-108',
    name: 'AMI-108',
    year: 2026,
    image: '/images/projects/ami-108-640.webp',
    imageSrcSet: '/images/projects/ami-108-640.webp 640w',
    imageAlt: {
      pt: 'Ilustração retrofuturista do AMI-108: um viajante e seu companheiro robótico diante de uma cidade futurista em tons verdes.',
      en: 'AMI-108 retrofuturistic illustration: a traveler and robotic companion facing a green-toned futuristic city.',
    },
    description: {
      pt: 'Jogo narrativo retrofuturista de sobrevivência, com cinco capítulos bilíngues, decisões ramificadas, progresso salvo e um companheiro de IA com respostas controladas.',
      en: 'A retrofuturistic narrative survival game with five bilingual chapters, branching decisions, saved progress, and an AI companion with controlled responses.',
    },
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'FastAPI',
      'Python',
      'Groq',
      'Docker',
    ],
    // Selected, overlapping source/tooling file associations from AMI-108
    // main 05acde1 (2026-11-23); not exclusive language percentages.
    stackFileCounts: {
      'Next.js': 21,
      React: 9,
      TypeScript: 43,
      NestJS: 22,
      Prisma: 7,
      PostgreSQL: 6,
      FastAPI: 1,
      Python: 10,
      Groq: 3,
      Docker: 3,
    },
    stackSnapshot: { pt: 'Stack principal · 23/11/2026', en: 'Core stack · Nov 23, 2026' },
    stackUsage: {
      'Next.js': { pt: 'Interface do jogo e rotas de mesmo domínio.', en: 'Game interface and same-origin routes.' },
      React: { pt: 'Cenas e componentes interativos.', en: 'Interactive scenes and components.' },
      TypeScript: { pt: 'Código tipado do front-end e da API.', en: 'Typed frontend and API code.' },
      NestJS: { pt: 'API e regras autoritativas da campanha.', en: 'Campaign API and authoritative game rules.' },
      Prisma: { pt: 'Modelos, migrações e persistência.', en: 'Models, migrations, and persistence.' },
      PostgreSQL: { pt: 'Sessões, escolhas e checkpoints salvos.', en: 'Stored sessions, choices, and checkpoints.' },
      FastAPI: { pt: 'Serviço interno de respostas autorizadas.', en: 'Internal authorized-response service.' },
      Python: { pt: 'Validação e integração da IA.', en: 'AI validation and integration.' },
      Groq: { pt: 'Inferência restrita para o companheiro de IA.', en: 'Constrained inference for the AI companion.' },
      Docker: { pt: 'Ambiente local de desenvolvimento com Compose.', en: 'Local development environment using Compose.' },
    },
    githubUrl: 'https://github.com/AlexandroLeao/ami-108',
    liveUrl: 'https://ami-108.vercel.app/game',
    details: {
      features: [
        {
          pt: 'Campanha completa com cinco capítulos, 12 cenas ilustradas e textos em português e inglês.',
          en: 'Complete five-chapter campaign with 12 illustrated scenes and Portuguese/English text.',
        },
        {
          pt: 'Escolhas ramificadas, três encontros, checkpoints e retomada do progresso salvo.',
          en: 'Branching choices, three encounters, checkpoints, and saved-progress recovery.',
        },
        {
          pt: 'Companheiro de IA com respostas validadas, contexto permitido e fallback narrativo seguro.',
          en: 'AI companion with validated responses, permitted context, and safe authored fallback.',
        },
        {
          pt: 'Interface cinematográfica responsiva, arte original e aviso editorial de conteúdo 16+.',
          en: 'Responsive cinematic interface, original artwork, and an editorial 16+ content advisory.',
        },
      ],
      architecture: {
        pt: 'Next.js, React e TypeScript na fachada pública. API REST privada NestJS com autoridade sobre o jogo, Prisma e PostgreSQL (Neon). FastAPI/Python com inferência Groq e fallback determinístico. Vercel em produção e Docker Compose no desenvolvimento local.',
        en: 'Next.js, React, and TypeScript as the public facade. Private authoritative NestJS REST API, Prisma, and PostgreSQL (Neon). FastAPI/Python with Groq inference and deterministic fallback. Vercel in production and Docker Compose for local development.',
      },
      challenges: {
        pt: 'Manter as escolhas e memórias coerentes ao longo da campanha, com regras determinísticas e IA restrita sem perder a experiência narrativa.',
        en: 'Keep decisions and memories consistent across the campaign, using deterministic rules and constrained AI without losing the narrative experience.',
      },
      practices: {
        pt: '352 testes automatizados da aplicação (Jest, Vitest e Pytest, 02/12/2026), integração contínua com GitHub Actions, idempotência, persistência transacional, logs estruturados, IDs de correlação, documentação técnica e ADRs.',
        en: '352 automated application tests (Jest, Vitest, and Pytest, Dec 2, 2026), GitHub Actions CI, idempotency, transactional persistence, structured logging, correlation IDs, technical documentation, and ADRs.',
      },
      engineeringLabs: [
        {
          pt: 'Observabilidade: OpenTelemetry, Prometheus, Grafana e Tempo validados localmente, com instrumentação opcional desativada na Vercel.',
          en: 'Observability: OpenTelemetry, Prometheus, Grafana, and Tempo validated locally, with optional instrumentation disabled on Vercel.',
        },
        {
          pt: 'Desempenho e dados: k6, SQL profiling (99 planos) e Redis (1.920 leituras). Os índices existentes foram mantidos e Redis não foi adotado no runtime.',
          en: 'Performance and data: k6, SQL profiling (99 plans), and Redis (1,920 reads). Existing indexes were retained and Redis was not adopted at runtime.',
        },
        {
          pt: 'Infraestrutura: Linux, Bash, IAM offline, Terraform com mocks e cluster kind real descartável. Implantação AWS adiada.',
          en: 'Infrastructure: Linux, Bash, offline IAM, mocked Terraform, and a real disposable kind cluster. AWS deployment deferred.',
        },
        {
          pt: 'IA: embeddings MiniLM em CPU, pgvector e RAG com recuperação real. LangChain, avaliação de LLMs e LangGraph com geração simulada. Sem integração ao jogo.',
          en: 'AI: CPU MiniLM embeddings, pgvector, and RAG with real retrieval. LangChain, LLM evaluation, and LangGraph with simulated generation. No game integration.',
        },
      ],
    },
  },
  {
    id: 'adventure-files',
    name: 'Adventure Files',
    year: 2026,
    image: '/images/projects/adventure-files-1200.webp',
    imageSrcSet: [
      '/images/projects/adventure-files-640.webp 640w',
      '/images/projects/adventure-files-1200.webp 1200w',
      '/images/projects/adventure-files-1672.webp 1672w',
    ].join(', '),
    imageAlt: {
      pt: 'Ilustração do Adventure Files com uma interface de criação de personagens RPG, classes de aventureiros e cenário de fantasia.',
      en: 'Adventure Files illustration showing an RPG character creator, adventurer classes, and a fantasy landscape.',
    },
    description: {
      pt: 'Aplicação full-stack para criar e salvar personagens de RPG, com login por email ou Google, persistência de dados e exportação de fichas PNG.',
      en: 'Full-stack application for creating and saving RPG characters, with email or Google sign-in, data persistence, and PNG character-sheet exports.',
    },
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Supabase',
      'Docker',
      'OpenAPI',
      'Playwright',
    ],
    // Selected file associations audited at RPG main 3fe824b on 2026-11-12.
    // Exact rules and lists: docs/performance-and-quality.md.
    stackFileCounts: {
      React: 18,
      TypeScript: 35,
      'Node.js': 7,
      Express: 5,
      PostgreSQL: 2,
      Supabase: 7,
      Docker: 4,
      OpenAPI: 2,
      Playwright: 5,
    },
    stackUsage: {
      React: { pt: 'Interface e personalização dos personagens.', en: 'Character creation and customization interface.' },
      TypeScript: { pt: 'Tipos e segurança dos dados no front-end.', en: 'Types and data safety in the frontend.' },
      'Node.js': { pt: 'Serviços de back-end da aplicação.', en: 'Application backend services.' },
      Express: { pt: 'Rotas e endpoints da API REST.', en: 'REST API routes and endpoints.' },
      PostgreSQL: { pt: 'Armazenamento dos dados dos personagens.', en: 'Storage for character data.' },
      Supabase: { pt: 'Autenticação por email ou Google e controle de acesso.', en: 'Email or Google authentication and access control.' },
      Docker: { pt: 'Imagem multi-stage da API e smoke em CI.', en: 'Multi-stage API image and CI smoke checks.' },
      OpenAPI: { pt: 'Contrato de cinco operações e testes de regressão.', en: 'Five-operation contract and regression tests.' },
      Playwright: { pt: 'Suíte full-stack original e laboratório cross-browser separado.', en: 'Original full-stack suite and separate cross-browser lab.' },
    },
    githubUrl: 'https://github.com/AlexandroLeao/rpg-character-creator',
    liveUrl: 'https://adventure-files-staging.vercel.app/',
    details: {
      features: [
        {
          pt: 'Login por email ou Google e recuperação por link.',
          en: 'Email or Google sign-in and link-based recovery.',
        },
        {
          pt: 'Criador em 6 etapas e 8 classes.',
          en: 'Six stages and eight character classes.',
        },
        {
          pt: 'Personagem salvo, edição e exclusão.',
          en: 'Save, edit, and delete one character.',
        },
        {
          pt: 'Fichas PNG Story/Status e Portrait.',
          en: 'Story/Status and Portrait PNG sheets.',
        },
      ],
      architecture: {
        pt: 'React/TypeScript, API REST Node.js/Express, Supabase Auth e PostgreSQL com RLS. OAuth 2.0/OIDC, OpenAPI 3.1 e Docker local para a API.',
        en: 'React/TypeScript, Node.js/Express REST API, Supabase Auth, and PostgreSQL with RLS. OAuth 2.0/OIDC, OpenAPI 3.1, and local API Docker image.',
      },
      challenges: {
        pt: 'Unir segurança por usuário a uma experiência retrô, responsiva e bilíngue.',
        en: 'Combine user-scoped security with a retro, responsive, bilingual experience.',
      },
      practices: {
        pt: 'Testes automatizados: 358 verificações aprovadas (12/11/2026). Laboratórios de QA com Postman/CLI, BDD, cross-browser, Cypress, SQL, ZAP e Java/Selenium/JUnit. Jira/Kanban e integração contínua.',
        en: 'Automated tests: 358 passing checks (Nov 12, 2026). QA labs with Postman/CLI, BDD, cross-browser, Cypress, SQL, ZAP, and Java/Selenium/JUnit. Jira/Kanban and continuous integration.',
      },
      visualReferences: [
        {
          pt: 'Pixel art original e RPGs',
          en: 'Original pixel art and RPGs',
        },
        {
          pt: 'Computadores retrô 80/90',
          en: 'Retro 80s/90s computers',
        },
        {
          pt: 'D&D · Zelda · Pokémon · Mario · Fallout · Adventure Time',
          en: 'D&D · Zelda · Pokémon · Mario · Fallout · Adventure Time',
        },
      ],
    },
  },
  {
    id: 'ideas-organizer',
    name: 'Ideas and Projects Organizer',
    nameTranslations: { pt: 'Ideas and Projects Organizer', en: 'Ideas and Projects Organizer' },
    year: 2026,
    image: '/images/projects/organizador-ideias-1200.webp',
    imageSrcSet: [
      '/images/projects/organizador-ideias-640.webp 640w',
      '/images/projects/organizador-ideias-1200.webp 1200w',
      '/images/projects/organizador-ideias-1672.webp 1672w',
    ].join(', '),
    imageAlt: {
      pt: 'Ilustração de um organizador de ideias com cartões de projetos, indicadores e uma lâmpada.',
      en: 'Illustration of an ideas organizer with project cards, status indicators, and a light bulb.',
    },
    description: {
      pt: 'Aplicação para registrar, organizar e acompanhar ideias e projetos pessoais, com categorias, prioridades e diferentes etapas de progresso.',
      en: 'An application for capturing, organizing, and tracking personal ideas and projects using categories, priorities, and progress stages.',
    },
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Router',
      'Vitest',
    ],
    stackFileCounts: {
      React: 9,
      TypeScript: 24,
      'Tailwind CSS': 7,
      'TanStack Router': 4,
      Vitest: 4,
    },
    stackUsage: {
      React: { pt: 'Interface de ideias, filtros e formulários.', en: 'Ideas, filters, and forms interface.' },
      TypeScript: { pt: 'Tipos dos projetos e dos estados.', en: 'Types for projects and application state.' },
      'Tailwind CSS': { pt: 'Estilos e responsividade da interface.', en: 'Interface styling and responsiveness.' },
      'TanStack Router': { pt: 'Navegação entre as telas.', en: 'Navigation between application screens.' },
      Vitest: { pt: 'Testes automatizados da aplicação.', en: 'Automated application tests.' },
    },
    githubUrl:
      'https://github.com/AlexandroLeao/app-project-ideias',
    liveUrl:
      'https://app-project-ideias.vercel.app/',
    details: {
      features: [
        {
          pt: 'Criar, editar e acompanhar ideias e projetos.',
          en: 'Create, edit, and track ideas and projects.',
        },
        {
          pt: 'Categorias, prioridades, status e prazos.',
          en: 'Categories, priorities, status, and deadlines.',
        },
        {
          pt: 'Busca, filtros e favoritos em uma visão prática.',
          en: 'Search, filters, and favorites in one clear view.',
        },
        {
          pt: 'Anexos privados com validação de arquivos e links temporários.',
          en: 'Private attachments with file validation and expiring links.',
        },
      ],
      architecture: {
        pt: 'React/TypeScript e TanStack, com dados no LocalStorage e anexos no Lovable Cloud.',
        en: 'React/TypeScript and TanStack, with LocalStorage data and Lovable Cloud attachments.',
      },
      challenges: {
        pt: 'Organizar muitos planos sem sobrecarregar a interface.',
        en: 'Organize many plans without overwhelming the interface.',
      },
      practices: {
        pt: 'Zod, validação de anexos, testes automatizados e integração contínua.',
        en: 'Zod, attachment validation, automated tests, and continuous integration.',
      },
    },
  },
  {
    id: 'natsu-matsuri',
    name: 'Natsu Matsuri Project',
    year: 2023,
    image: '/images/projects/natsu-matsuri-1200.webp',
    imageSrcSet: [
      '/images/projects/natsu-matsuri-640.webp 640w',
      '/images/projects/natsu-matsuri-1200.webp 1200w',
      '/images/projects/natsu-matsuri-1672.webp 1672w',
    ].join(', '),
    imageAlt: {
      pt: 'Ilustração de um sistema financeiro com cartões de entradas, saídas e saldo, além de registros de vendas.',
      en: 'Illustration of a financial system with income, expense, and balance cards alongside sales records.',
    },
    description: {
      pt: 'Sistema desenvolvido para registrar movimentações financeiras e acompanhar os resultados das vendas durante um festival cultural japonês.',
      en: 'A system developed to record financial transactions and track sales results during a Japanese cultural festival.',
    },
    technologies: [
      'React',
      'JavaScript',
      'styled-components',
      'LocalStorage',
    ],
    stackFileCounts: {
      React: 8,
      JavaScript: 15,
      'styled-components': 7,
      LocalStorage: 2,
    },
    stackUsage: {
      React: { pt: 'Componentes dos registros financeiros.', en: 'Financial records interface components.' },
      JavaScript: { pt: 'Cálculos de entradas, saídas e saldo.', en: 'Income, expense, and balance calculations.' },
      'styled-components': { pt: 'Estilos dos componentes da interface.', en: 'Styles for interface components.' },
      LocalStorage: { pt: 'Persistência das transações no navegador.', en: 'Transaction persistence in the browser.' },
    },
    githubUrl:
      'https://github.com/AlexandroLeao/natsu-matsuri-project',
    liveUrl:
      'https://alexandroleao.github.io/natsu-matsuri-project/',
    details: {
      features: [
        {
          pt: 'Registro de entradas, saídas e vendas do festival.',
          en: 'Track festival income, expenses, and sales.',
        },
        {
          pt: 'Seleção de produtos, quantidades e valores.',
          en: 'Select products, quantities, and prices.',
        },
        {
          pt: 'Cálculo automático de totais e saldo.',
          en: 'Automatic totals and balance calculations.',
        },
        {
          pt: 'Histórico com edição e exclusão de transações.',
          en: 'Transaction history with editing and deletion.',
        },
      ],
      architecture: {
        pt: 'React, styled-components, hooks e persistência no LocalStorage.',
        en: 'React, styled-components, hooks, and LocalStorage persistence.',
      },
      challenges: {
        pt: 'Transformar o controle financeiro de um evento em uma tela simples.',
        en: 'Turn event finances into one simple management screen.',
      },
      practices: {
        pt: 'Componentes reutilizáveis, cálculos reativos e versionamento Git.',
        en: 'Reusable components, reactive calculations, and Git versioning.',
      },
    },
  },
]
