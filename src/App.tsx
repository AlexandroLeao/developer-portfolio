import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  BookOpen,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
} from 'lucide-react'
import Header from './components/Header'
import ContactModal from './components/ContactModal'
import Footer from './components/Footer'
import CertificationCard from './components/CertificationCard'
import {
  academicEducation,
  certificationCategories,
  certifications,
  ongoingEducation,
  type CertificationCategory,
} from './data/certifications'
import ExperienceTimeline from './components/ExperienceTimeline'
import HeroMascot from './components/HeroMascot'
import TechnologyIcon from './components/TechnologyIcon'
import { centerMobileSelection } from './utils/centerMobileSelection'
import { useMobileSwipe } from './utils/useMobileSwipe'
import ProjectCard from './components/ProjectCard'
import { projects } from './data/projects'

type Language = 'pt' | 'en'

type CategoryId =
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'cloud'
  | 'testing'
  | 'engineering'
  | 'observability'

type TechnologyEvidence = 'implemented' | 'lab' | 'studied' | 'studying' | 'planned'

type Technology = {
  id: string
  name: string
  icon: string
  evidence: TechnologyEvidence
  description: {
    pt: string
    en: string
  }
}

type TechnologyCategory = {
  id: CategoryId
  title: {
    pt: string
    en: string
  }
  technologies: Technology[]
}

const technologyCategories: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: { pt: 'Front-End', en: 'Front-End' },
    technologies: [
      {
        id: 'html',
        name: 'HTML5',
        icon: 'devicon-html5-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo HTML5 para estruturar páginas semânticas, acessíveis e organizadas.',
          en: 'I use HTML5 to build semantic, accessible, and well-structured web pages.',
        },
      },
      {
        id: 'css',
        name: 'CSS3',
        icon: 'devicon-css3-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo CSS3 para criar layouts responsivos, animações e experiências visuais consistentes.',
          en: 'I use CSS3 to create responsive layouts, animations, and consistent visual experiences.',
        },
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        icon: 'devicon-javascript-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo JavaScript para desenvolver interatividade, lógica de aplicações e integração com APIs.',
          en: 'I use JavaScript to implement interactivity, application logic, and API integrations.',
        },
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        icon: 'devicon-typescript-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo TypeScript para adicionar tipagem estática, melhorar a manutenção e reduzir erros no desenvolvimento.',
          en: 'I use TypeScript to add static typing, improve maintainability, and reduce development errors.',
        },
      },
      {
        id: 'react',
        name: 'React',
        icon: 'devicon-react-original',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo React para construir interfaces dinâmicas com componentes reutilizáveis e gerenciamento de estado.',
          en: 'I use React to build dynamic interfaces with reusable components and state management.',
        },
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        icon: 'brand-nextjs',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Next.js para criar interfaces com React, rotas de servidor e integração segura com APIs pelo mesmo domínio.',
          en: 'I use Next.js to build React interfaces, server routes, and secure same-origin API integrations.',
        },
      },
      {
        id: 'css-modules',
        name: 'CSS Modules',
        icon: 'brand-cssmodules',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo CSS Modules para isolar estilos por componente, evitar conflitos de classes e organizar interfaces responsivas.',
          en: 'I use CSS Modules to scope styles to components, prevent class name conflicts, and organize responsive interfaces.',
        },
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        icon: 'devicon-tailwindcss-original',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Tailwind CSS para desenvolver interfaces responsivas com estilos consistentes e reutilizáveis.',
          en: 'I use Tailwind CSS to develop responsive interfaces with consistent, reusable styles.',
        },
      },
      {
        id: 'bootstrap',
        name: 'Bootstrap',
        icon: 'devicon-bootstrap-plain',
        evidence: 'studied',
        description: {
          pt: 'Estudei Bootstrap 4, incluindo grids responsivos, utilitários e componentes de interface.',
          en: 'I studied Bootstrap 4, including responsive grids, utilities, and interface components.',
        },
      },
      {
        id: 'tanstack',
        name: 'TanStack',
        icon: 'brand-tanstack',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo TanStack Router, Start e Query para estruturar rotas, aplicações e gerenciamento de dados assíncronos.',
          en: 'I use TanStack Router, Start, and Query to structure routes, applications, and asynchronous data fetching.',
        },
      },
      {
        id: 'angular',
        name: 'Angular',
        icon: 'brand-angular',
        evidence: 'implemented',
        description: {
          pt: 'Desenvolvi um CRUD com Angular 16, Angular Material e uma API simulada com JSON Server.',
          en: 'I built a CRUD application with Angular 16, Angular Material, and a mock API using JSON Server.',
        },
      },
      {
        id: 'jquery',
        name: 'jQuery',
        icon: 'brand-jquery',
        evidence: 'studied',
        description: {
          pt: 'Estudei jQuery para manipulação do DOM, seletores, eventos e efeitos em páginas web.',
          en: 'I studied jQuery for DOM manipulation, selectors, events, and effects on web pages.',
        },
      },
    ],
  },
  {
    id: 'backend',
    title: { pt: 'Back-End & Dados', en: 'Back-End & Data' },
    technologies: [
      {
        id: 'nodejs',
        name: 'Node.js',
        icon: 'devicon-nodejs-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Node.js para desenvolver APIs com Express e NestJS, estruturando serviços, regras de negócio e comunicação entre sistemas.',
          en: 'I use Node.js to build APIs with Express and NestJS, organizing services, business rules, and communication between systems.',
        },
      },
      {
        id: 'express',
        name: 'Express',
        icon: 'devicon-express-original',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Express para estruturar rotas, middlewares e APIs em aplicações Node.js.',
          en: 'I use Express to structure routes, middleware, and APIs in Node.js applications.',
        },
      },
      {
        id: 'nestjs',
        name: 'NestJS',
        icon: 'brand-nestjs',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo NestJS para estruturar APIs, aplicar regras de negócio no servidor e organizar sessões e comandos idempotentes.',
          en: 'I use NestJS to structure APIs, enforce server-side business rules, and manage sessions and idempotent commands.',
        },
      },
      {
        id: 'rest',
        name: 'APIs REST',
        icon: 'network',
        evidence: 'implemented',
        description: {
          pt: 'Desenvolvo e integro APIs REST para permitir a comunicação entre interfaces, serviços e bancos de dados.',
          en: 'I build and integrate REST APIs to connect interfaces, services, and databases.',
        },
      },
      {
        id: 'openapi',
        name: 'OpenAPI',
        icon: 'file-json',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo OpenAPI 3.1 para documentar operações REST, definir contratos de requisição e resposta e apoiar testes automatizados de APIs.',
          en: 'I use OpenAPI 3.1 to document REST operations, define request and response contracts, and support automated API testing.',
        },
      },
      {
        id: 'sql',
        name: 'SQL',
        icon: 'database',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo SQL para consultas, transações e integridade de dados. Em laboratório, analiso planos de execução, índices e concorrência.',
          en: 'I use SQL for queries, transactions, and data integrity. In labs, I analyze query plans, indexes, and concurrency.',
        },
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        icon: 'devicon-postgresql-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo PostgreSQL para modelar e persistir dados relacionais, gerenciar transações e armazenar sessões, inclusive com infraestrutura gerenciada no Neon.',
          en: 'I use PostgreSQL to model and persist relational data, manage transactions, and store sessions, including on managed Neon infrastructure.',
        },
      },
      {
        id: 'prisma',
        name: 'Prisma',
        icon: 'brand-prisma',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Prisma para modelar entidades, gerenciar migrações e acessar dados PostgreSQL por meio de serviços de back-end.',
          en: 'I use Prisma to model entities, manage migrations, and access PostgreSQL data through backend services.',
        },
      },
      {
        id: 'python',
        name: 'Python',
        icon: 'brand-python',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Python para desenvolver serviços internos, validar contratos, integrar provedores de IA e tratar falhas de inferência.',
          en: 'I use Python to build internal services, validate contracts, integrate AI providers, and handle inference failures.',
        },
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        icon: 'brand-fastapi',
        evidence: 'implemented',
        description: {
          pt: 'Implementei um serviço interno com FastAPI para processar solicitações autorizadas e validar entradas com Pydantic.',
          en: 'I implemented an internal FastAPI service to process authorized requests and validate input with Pydantic.',
        },
      },
      {
        id: 'go',
        name: 'Go (Golang)',
        icon: 'brand-go',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Go para desenvolver APIs REST com net/http, validar entradas, tratar erros e organizar a lógica de negócio em serviços sem estado.',
          en: 'I use Go to build REST APIs with net/http, validate inputs, handle errors, and organize business logic in stateless services.',
        },
      },
      {
        id: 'java',
        name: 'Java',
        icon: 'devicon-java-plain',
        evidence: 'implemented',
        description: {
          pt: 'Apliquei Java 21 em automação de testes com Selenium, JUnit e Maven, em laboratório isolado. Continuo estudando desenvolvimento back-end e orientação a objetos.',
          en: 'I applied Java 21 to test automation with Selenium, JUnit, and Maven in an isolated lab. I continue studying backend development and object-oriented programming.',
        },
      },
      {
        id: 'oauth-oidc',
        name: 'OAuth 2.0 / OIDC',
        icon: 'key-round',
        evidence: 'implemented',
        description: {
          pt: 'Implementei login Google com Supabase Auth, consentimento versionado e admissão de sessões pelo back-end, preservando o acesso por email e senha.',
          en: 'I implemented Google sign-in with Supabase Auth, versioned consent, and backend session admission, while preserving email and password access.',
        },
      },
      {
        id: 'supabase',
        name: 'Supabase',
        icon: 'brand-supabase',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Supabase com PostgreSQL, autenticação e políticas RLS para proteger dados de usuários.',
          en: 'I use Supabase with PostgreSQL, authentication, and RLS policies to protect user data.',
        },
      },
      {
        id: 'neon',
        name: 'Neon',
        icon: 'brand-neon',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Neon como PostgreSQL gerenciado para persistir dados relacionais, sessões e transações de aplicações.',
          en: 'I use managed Neon PostgreSQL to persist relational data, application sessions, and transactions.',
        },
      },
      {
        id: 'sql-profiling',
        name: 'SQL Profiling',
        icon: 'chart-no-axes-combined',
        evidence: 'lab',
        description: {
          pt: 'Avaliei 99 planos de execução e contenção de transações em PostgreSQL descartável, mantendo os índices existentes nas consultas avaliadas.',
          en: 'I evaluated 99 query plans and transaction contention on disposable PostgreSQL, retaining existing indexes for the tested queries.',
        },
      },
      {
        id: 'redis',
        name: 'Redis',
        icon: 'brand-redis',
        evidence: 'lab',
        description: {
          pt: 'Avalio Redis em laboratório para cache, latência, expiração, invalidação e consistência de dados, comparando seus resultados com leituras diretas.',
          en: 'I evaluate Redis in labs for caching, latency, expiration, invalidation, and data consistency, comparing results with direct reads.',
        },
      },
    ],
  },
  {
    id: 'ai',
    title: {
      pt: 'Inteligência Artificial',
      en: 'Artificial Intelligence',
    },
    technologies: [
      {
        id: 'generative-ai',
        name: 'IA Generativa',
        icon: 'sparkles',
        evidence: 'implemented',
        description: {
          pt: 'Aplico IA generativa em funcionalidades com opções de resposta autorizadas, validação no servidor e tratamento seguro de falhas.',
          en: 'I apply generative AI to features with preapproved response options, server-side validation, and safe failure handling.',
        },
      },
      {
        id: 'llms',
        name: 'LLMs',
        icon: 'brain-circuit',
        evidence: 'implemented',
        description: {
          pt: 'Integro modelos de linguagem a aplicações por APIs de inferência, com contexto restrito, respostas validadas e regras de negócio no servidor.',
          en: 'I integrate language models into applications through inference APIs, with limited context, validated responses, and server-side business rules.',
        },
      },
      {
        id: 'groq',
        name: 'Groq',
        icon: 'brand-groq',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo a API Groq para integrar inferência de modelos de linguagem com saídas estruturadas, validação e respostas alternativas em caso de falha.',
          en: 'I use the Groq API to integrate language-model inference with structured outputs, validation, and fallback responses when needed.',
        },
      },
      {
        id: 'ai-agents',
        name: 'Agentes de IA',
        icon: 'bot',
        evidence: 'planned',
        description: {
          pt: 'Agentes de IA integram modelos de linguagem, ferramentas e APIs para automatizar tarefas.',
          en: 'AI agents connect language models, tools, and APIs to automate tasks.',
        },
      },
      {
        id: 'applied-ai',
        name: 'IA Aplicada',
        icon: 'brain',
        evidence: 'implemented',
        description: {
          pt: 'Aplico inteligência artificial com contexto controlado, validação de respostas, limites de uso e mecanismos seguros de fallback.',
          en: 'I apply artificial intelligence with controlled context, response validation, usage limits, and safe fallback mechanisms.',
        },
      },
      {
        id: 'embeddings',
        name: 'Embeddings',
        icon: 'binary',
        evidence: 'lab',
        description: {
          pt: 'Gerei embeddings MiniLM reais em CPU para segmentos sintéticos e avaliei a recuperação semântica em laboratório.',
          en: 'I generated real CPU MiniLM embeddings for synthetic chunks and evaluated semantic retrieval in a lab.',
        },
      },
      {
        id: 'pgvector',
        name: 'pgvector',
        icon: 'database',
        evidence: 'lab',
        description: {
          pt: 'Utilizo pgvector em laboratório para armazenar embeddings no PostgreSQL e executar buscas vetoriais por similaridade.',
          en: 'I use pgvector in labs to store embeddings in PostgreSQL and perform similarity-based vector searches.',
        },
      },
      {
        id: 'rag',
        name: 'RAG',
        icon: 'file-search',
        evidence: 'lab',
        description: {
          pt: 'Aplico RAG em laboratório para recuperar contexto relevante, preservar referências às fontes e tratar evidência insuficiente em um corpus sintético.',
          en: 'I apply RAG in labs to retrieve relevant context, preserve source references, and handle insufficient evidence using a synthetic corpus.',
        },
      },
      {
        id: 'langchain',
        name: 'LangChain',
        icon: 'brand-langchain',
        evidence: 'lab',
        description: {
          pt: 'Utilizo LangChain em laboratório para encadear recuperação vetorial, saídas estruturadas, validação de citações e geração simulada.',
          en: 'I use LangChain in labs to combine vector retrieval, structured outputs, citation validation, and simulated generation.',
        },
      },
      {
        id: 'llm-evaluation',
        name: 'LLM Evaluation',
        icon: 'list-checks',
        evidence: 'lab',
        description: {
          pt: 'Avalio relevância, citações, recusa, validação de saídas, falhas e timeouts em fluxos de IA com geração simulada.',
          en: 'I evaluate relevance, citations, refusal, output validation, failures, and timeouts in AI workflows with simulated generation.',
        },
      },
      {
        id: 'langgraph',
        name: 'LangGraph',
        icon: 'brand-langgraph',
        evidence: 'lab',
        description: {
          pt: 'Modelei um workflow com estado explícito, transições, limite de nós, timeout e fallback, com recuperação real e geração simulada.',
          en: 'I modeled a workflow with explicit state, transitions, node limits, timeout, and fallback, using real retrieval and simulated generation.',
        },
      },
    ],
  },
  {
    id: 'cloud',
    title: {
      pt: 'Cloud & DevOps — Fundamentos',
      en: 'Cloud & DevOps — Fundamentals',
    },
    technologies: [
      {
        id: 'aws',
        name: 'AWS',
        icon: 'devicon-amazonwebservices-plain-wordmark',
        evidence: 'studied',
        description: {
          pt: 'Estudei fundamentos dos serviços AWS, incluindo EC2, Lambda e IAM.',
          en: 'I studied AWS service fundamentals, including EC2, Lambda, and IAM.',
        },
      },
      {
        id: 'azure',
        name: 'Azure',
        icon: 'devicon-azure-plain',
        evidence: 'studied',
        description: {
          pt: 'Estudei fundamentos de infraestrutura e serviços do Microsoft Azure, incluindo máquinas virtuais e redes.',
          en: 'I studied Microsoft Azure infrastructure and service fundamentals, including virtual machines and networking.',
        },
      },
      {
        id: 'gcp',
        name: 'Google Cloud',
        icon: 'devicon-googlecloud-plain',
        evidence: 'studied',
        description: {
          pt: 'Estudei conceitos de serviços e infraestrutura do Google Cloud.',
          en: 'I studied Google Cloud service and infrastructure concepts.',
        },
      },
      {
        id: 'vercel',
        name: 'Vercel',
        icon: 'brand-vercel',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Vercel para publicar aplicações web e integrar serviços de API e IA, mantendo rotas e configurações de ambiente organizadas.',
          en: 'I use Vercel to deploy web applications and integrate API and AI services while managing routes and environment configuration.',
        },
      },
      {
        id: 'docker',
        name: 'Docker',
        icon: 'devicon-docker-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Docker para criar imagens multi-stage com usuários não-root e verificações em CI, além de organizar serviços locais com Docker Compose.',
          en: 'I use Docker to build multi-stage images with non-root users and CI checks, and to organize local services with Docker Compose.',
        },
      },
      {
        id: 'nginx',
        name: 'Nginx',
        icon: 'brand-nginx',
        evidence: 'implemented',
        description: {
          pt: 'Configuro Nginx em Docker para servir aplicações estáticas em ambiente local e CI, com execução não-root e validação HTTP de arquivos.',
          en: 'I configure Nginx in Docker to serve static applications locally and in CI, with a non-root runtime and HTTP asset checks.',
        },
      },
      {
        id: 'kubernetes',
        name: 'Kubernetes',
        icon: 'devicon-kubernetes-plain',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Kubernetes em laboratório com clusters kind descartáveis, Deployments, Services, probes, limites de recursos e testes de reinício.',
          en: 'I use Kubernetes in labs with disposable kind clusters, Deployments, Services, probes, resource limits, and restart tests.',
        },
      },
      {
        id: 'cicd',
        name: 'CI/CD',
        icon: 'devicon-githubactions-plain',
        evidence: 'implemented',
        description: {
          pt: 'Implementei workflows de GitHub Actions para lint, builds, testes automatizados, acessibilidade, regressão visual, Storybook, performance e validação de contêineres.',
          en: 'I build GitHub Actions workflows for linting, builds, automated tests, accessibility, visual regression, Storybook, performance, and container checks.',
        },
      },
      {
        id: 'linux',
        name: 'Linux',
        icon: 'brand-linux',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Linux em laboratório para verificar CPU, memória, disco e disponibilidade de serviços.',
          en: 'I use Linux in labs to check CPU, memory, disk, and service availability.',
        },
      },
      {
        id: 'bash',
        name: 'Bash',
        icon: 'terminal',
        evidence: 'lab',
        description: {
          pt: 'Desenvolvi scripts Bash de preflight e health checks locais, com limites de tempo e testes de falhas.',
          en: 'I developed Bash preflight and local health-check scripts with time limits and failure tests.',
        },
      },
      {
        id: 'iam',
        name: 'AWS IAM',
        icon: 'key-round',
        evidence: 'lab',
        description: {
          pt: 'Avalio políticas IAM em laboratório com matrizes offline de permissões, menor privilégio e casos de autorização.',
          en: 'I evaluate IAM policies in labs using offline permission matrices, least privilege, and authorization test cases.',
        },
      },
      {
        id: 'terraform',
        name: 'Terraform',
        icon: 'brand-terraform',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Terraform em laboratório para modelar infraestrutura declarativa e validar planos de execução com providers simulados.',
          en: 'I use Terraform in labs to model declarative infrastructure and validate execution plans with mock providers.',
        },
      },
    ],
  },
  {
    id: 'testing',
    title: { pt: 'Qualidade & Testes', en: 'Quality & Testing' },
    technologies: [
      {
        id: 'qa',
        name: 'QA',
        icon: 'shield-check',
        evidence: 'implemented',
        description: {
          pt: 'Aplico qualidade de software com testes unitários, de integração, E2E, acessibilidade automatizada e verificações de entrega para melhorar a confiabilidade.',
          en: 'I apply software quality practices through unit, integration, E2E, automated accessibility, and delivery checks to improve reliability.',
        },
      },
      {
        id: 'vitest',
        name: 'Vitest',
        icon: 'brand-vitest',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Vitest para testar componentes, regras de negócio, integrações e contratos de APIs.',
          en: 'I use Vitest to test components, business rules, integrations, and API contracts.',
        },
      },
      {
        id: 'jest',
        name: 'Jest',
        icon: 'brand-jest',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Jest para testar regras de domínio, serviços e integrações de APIs NestJS.',
          en: 'I use Jest to test domain rules, services, and NestJS API integrations.',
        },
      },
      {
        id: 'pytest',
        name: 'Pytest',
        icon: 'brand-pytest',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Pytest para verificar contratos, integrações de provedores e cenários de falha em serviços Python.',
          en: 'I use Pytest to verify contracts, provider integrations, and failure scenarios in Python services.',
        },
      },
      {
        id: 'go-testing',
        name: 'Go Testing',
        icon: 'test-tube',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo testing e httptest em Go para testar regras de negócio e endpoints HTTP, medir cobertura e detectar condições de corrida.',
          en: 'I use Go testing and httptest to test business logic and HTTP endpoints, measure coverage, and detect data races.',
        },
      },
      {
        id: 'playwright',
        name: 'Playwright',
        icon: 'scan-eye',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Playwright para testes E2E com Supabase local isolado, validação em Chromium, Firefox e WebKit e comparação de capturas de referência.',
          en: 'I use Playwright for E2E tests with isolated local Supabase, validation in Chromium, Firefox, and WebKit, and reference screenshot comparisons.',
        },
      },
      {
        id: 'testing-library',
        name: 'React Testing Library',
        icon: 'brand-testinglibrary',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo React Testing Library para testar componentes por meio de consultas semânticas, eventos de usuário e resultados observáveis.',
          en: 'I use React Testing Library to test components through semantic queries, user events, and observable outcomes.',
        },
      },
      {
        id: 'axe-core',
        name: 'axe-core',
        icon: 'accessibility',
        evidence: 'implemented',
        description: {
          pt: 'Integro axe-core aos testes de navegador para detectar violações automatizáveis de acessibilidade em estados representativos da interface.',
          en: 'I integrate axe-core into browser tests to detect automatable accessibility violations in representative UI states.',
        },
      },
      {
        id: 'lighthouse',
        name: 'Lighthouse',
        icon: 'brand-lighthouse',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Lighthouse CI para avaliar builds em perfis mobile e desktop, comparar métricas de laboratório e registrar relatórios.',
          en: 'I use Lighthouse CI to assess builds in mobile and desktop profiles, compare lab metrics, and record reports.',
        },
      },
      {
        id: 'visual-regression',
        name: 'Visual Regression',
        icon: 'monitor-check',
        evidence: 'implemented',
        description: {
          pt: 'Aplico regressão visual com capturas de referência versionadas, comparações automatizadas e verificações de integridade das baselines.',
          en: 'I apply visual regression testing with versioned reference screenshots, automated comparisons, and baseline integrity checks.',
        },
      },
      {
        id: 'performance-budgets',
        name: 'Performance Budgets',
        icon: 'chart-no-axes-combined',
        evidence: 'implemented',
        description: {
          pt: 'Defino limites de tamanho para JavaScript, CSS, fontes e imagens e automatizo sua verificação no processo de build.',
          en: 'I define size budgets for JavaScript, CSS, fonts, and images and automate their verification in the build process.',
        },
      },
      {
        id: 'postman',
        name: 'Postman',
        icon: 'brand-postman',
        evidence: 'implemented',
        description: {
          pt: 'Criei coleções e assertions de APIs REST e executei os testes pelo Postman CLI em ambiente local isolado.',
          en: 'I created REST API collections and assertions and ran the tests through Postman CLI in an isolated local environment.',
        },
      },
      {
        id: 'bdd',
        name: 'BDD',
        icon: 'list-checks',
        evidence: 'implemented',
        description: {
          pt: 'Transformei regras de negócio em cenários Gherkin executáveis com Cucumber, vinculados aos requisitos do projeto.',
          en: 'I turned business rules into executable Gherkin scenarios with Cucumber, linked to project requirements.',
        },
      },
      {
        id: 'cypress',
        name: 'Cypress',
        icon: 'brand-cypress',
        evidence: 'implemented',
        description: {
          pt: 'Automatizei fluxos de interface, persistência e tratamento de falhas simuladas em uma suíte complementar isolada.',
          en: 'I automated UI flows, persistence, and simulated failure handling in an isolated complementary suite.',
        },
      },
      {
        id: 'selenium',
        name: 'Selenium',
        icon: 'brand-selenium',
        evidence: 'implemented',
        description: {
          pt: 'Automatizei fluxos reais de navegador com Java e Page Objects em um módulo de QA independente.',
          en: 'I automated real browser flows with Java and Page Objects in a standalone QA module.',
        },
      },
      {
        id: 'junit',
        name: 'JUnit',
        icon: 'test-tube',
        evidence: 'implemented',
        description: {
          pt: 'Estruturei e executei testes funcionais e de ambiente em Java, com Maven e relatórios de execução.',
          en: 'I structured and ran functional and environment tests in Java using Maven and execution reports.',
        },
      },
      {
        id: 'owasp-zap',
        name: 'OWASP ZAP',
        icon: 'brand-zap',
        evidence: 'implemented',
        description: {
          pt: 'Realizei análise passiva de segurança em laboratório, com triagem de alertas, correções candidatas e retestes.',
          en: 'I performed passive security analysis in a lab, including alert triage, candidate fixes, and retesting.',
        },
      },
      {
        id: 'k6',
        name: 'k6',
        icon: 'brand-k6',
        evidence: 'lab',
        description: {
          pt: 'Utilizo k6 em laboratórios descartáveis para testes de carga sintética, latência, concorrência, replay e integridade de recibos.',
          en: 'I use k6 in disposable labs to test synthetic load, latency, concurrency, replay, and receipt integrity.',
        },
      },
    ],
  },
  {
    id: 'engineering',
    title: {
      pt: 'Engenharia & Ferramentas',
      en: 'Engineering & Tools',
    },
    technologies: [
      {
        id: 'git',
        name: 'Git',
        icon: 'devicon-git-plain',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Git para versionar código, organizar alterações e acompanhar a evolução dos projetos.',
          en: 'I use Git for version control, organizing changes, and tracking project evolution.',
        },
      },
      {
        id: 'github',
        name: 'GitHub',
        icon: 'devicon-github-original',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo GitHub para versionar entregas, organizar issues e pull requests, registrar revisões e manter histórico de alterações.',
          en: 'I use GitHub to version deliveries, organize issues and pull requests, record reviews, and maintain change history.',
        },
      },
      {
        id: 'jira',
        name: 'Jira',
        icon: 'brand-jira',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Jira para organizar épicos, tarefas, prioridades, critérios de aceite e dependências de entregas.',
          en: 'I use Jira to organize epics, tasks, priorities, acceptance criteria, and delivery dependencies.',
        },
      },
      {
        id: 'kanban',
        name: 'Kanban',
        icon: 'kanban',
        evidence: 'implemented',
        description: {
          pt: 'Apliquei um fluxo visual de trabalho com planejamento, execução, revisão e conclusão, limitando o trabalho em andamento.',
          en: 'I applied a visual workflow for planning, implementation, review, and completion, limiting work in progress.',
        },
      },
      {
        id: 'scrum',
        name: 'Scrum',
        icon: 'refresh-cw',
        evidence: 'studied',
        description: {
          pt: 'Conheço práticas Scrum para planejar entregas incrementais, organizar prioridades e promover melhoria contínua.',
          en: 'I understand Scrum practices for incremental delivery, prioritization, and continuous improvement.',
        },
      },
      {
        id: 'uml',
        name: 'UML',
        icon: 'devicon-unifiedmodelinglanguage-plain',
        evidence: 'studied',
        description: {
          pt: 'Estudei modelagem UML para representar requisitos, casos de uso e interações de sistemas.',
          en: 'I studied UML modeling to represent requirements, use cases, and system interactions.',
        },
      },
      {
        id: 'zod',
        name: 'Zod',
        icon: 'brand-zod',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Zod para validar dados e tornar mais segura a comunicação entre formulários, APIs e aplicações.',
          en: 'I use Zod to validate data and make communication between forms, APIs, and applications safer.',
        },
      },
      {
        id: 'vite',
        name: 'Vite',
        icon: 'brand-vite',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Vite para desenvolvimento frontend, integração com TypeScript e React, e geração de builds estáticos otimizados.',
          en: 'I use Vite for frontend development, TypeScript and React integration, and optimized static builds.',
        },
      },
      {
        id: 'eslint',
        name: 'ESLint',
        icon: 'brand-eslint',
        evidence: 'implemented',
        description: {
          pt: 'Configuro ESLint para verificar padrões de código, regras de TypeScript e React, integrando a análise estática à CI.',
          en: 'I configure ESLint to check code conventions, TypeScript and React rules, and integrate static analysis into CI.',
        },
      },
      {
        id: 'figma',
        name: 'Figma',
        icon: 'brand-figma',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Figma para estruturar componentes, variantes, tokens visuais e protótipos de fluxos responsivos.',
          en: 'I use Figma to structure components, variants, visual tokens, and responsive flow prototypes.',
        },
      },
      {
        id: 'storybook',
        name: 'Storybook',
        icon: 'brand-storybook',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo Storybook para documentar e validar componentes isolados, seus estados, temas, idiomas e interações.',
          en: 'I use Storybook to document and validate isolated components, their states, themes, languages, and interactions.',
        },
      },
      {
        id: 'design-system',
        name: 'Design System',
        icon: 'layers',
        evidence: 'implemented',
        description: {
          pt: 'Estruturo design systems com tokens semânticos, componentes reutilizáveis e documentação de estados para manter consistência entre design e implementação.',
          en: 'I structure design systems with semantic tokens, reusable components, and state documentation to keep design and implementation consistent.',
        },
      },
      {
        id: 'ux-ui',
        name: 'UX/UI Design',
        icon: 'palette',
        evidence: 'studied',
        description: {
          pt: 'Estudei design centrado no usuário, arquitetura da informação e testes de usabilidade, e aplico prototipação e composição de interfaces responsivas.',
          en: 'I studied user-centered design, information architecture, and usability testing, and apply prototyping and responsive interface composition.',
        },
      },
    ],
  },
  {
    id: 'observability',
    title: { pt: 'Observabilidade', en: 'Observability' },
    technologies: [
      {
        id: 'structured-logging',
        name: 'Structured Logging',
        icon: 'file-json',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo logs estruturados para registrar eventos, códigos de erro e informações operacionais com proteção de dados sensíveis.',
          en: 'I use structured logging to record events, error codes, and operational information with sensitive-data protection.',
        },
      },
      {
        id: 'correlation-ids',
        name: 'Correlation IDs',
        icon: 'fingerprint',
        evidence: 'implemented',
        description: {
          pt: 'Utilizo IDs de correlação para acompanhar requisições entre serviços e relacionar eventos de logs com segurança.',
          en: 'I use correlation IDs to track requests across services and securely associate log events.',
        },
      },
      {
        id: 'opentelemetry',
        name: 'OpenTelemetry',
        icon: 'brand-opentelemetry',
        evidence: 'lab',
        description: {
          pt: 'Utilizo OpenTelemetry em laboratório para instrumentar serviços, propagar contexto de rastreamento e exportar traces via OTLP.',
          en: 'I use OpenTelemetry in labs to instrument services, propagate trace context, and export traces via OTLP.',
        },
      },
      {
        id: 'prometheus',
        name: 'Prometheus',
        icon: 'brand-prometheus',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Prometheus em laboratório para coletar métricas privadas, medir latência com histogramas e consultar indicadores com PromQL.',
          en: 'I use Prometheus in labs to scrape private metrics, measure latency with histograms, and query indicators using PromQL.',
        },
      },
      {
        id: 'grafana',
        name: 'Grafana',
        icon: 'brand-grafana',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Grafana em laboratório para configurar dashboards, visualizar métricas Prometheus e consultar traces no Tempo.',
          en: 'I use Grafana in labs to configure dashboards, visualize Prometheus metrics, and query traces in Tempo.',
        },
      },
      {
        id: 'tempo',
        name: 'Grafana Tempo',
        icon: 'route',
        evidence: 'lab',
        description: {
          pt: 'Utilizo Grafana Tempo em laboratório para receber traces via OTLP, consultar rastreamentos persistidos e analisar requisições distribuídas.',
          en: 'I use Grafana Tempo in labs to ingest traces via OTLP, query persisted traces, and analyze distributed requests.',
        },
      },
    ],
  },
]

const translations = {
  pt: {
    hero: {
      role: 'Desenvolvedor de Software',
      description: 'Transformando código em soluções.',
      contact: 'Entrar em contato',
      resume: 'Baixar currículo',
      resumeLabel: 'Baixar currículo em PDF',
      illustration: 'Ilustração de Alexandro Leão utilizando um notebook',
      scrollHint: 'Role para explorar',
    },
    about: {
      eyebrow: 'O QUE ME MOVE',
      title: 'Sobre mim',
      paragraphs: [
        'Sou Desenvolvedor de Software, formado em Análise e Desenvolvimento de Sistemas, e acredito no potencial da tecnologia para transformar problemas reais em soluções eficientes.',
        'Gosto de compreender os desafios por trás de cada necessidade e desenvolver ferramentas que simplifiquem processos e gerem resultados. Essa abordagem já me levou a criar soluções para gestão de vendas, controle de estoque e organização de projetos pessoais.',
        'Minha trajetória também fortaleceu habilidades como comunicação, liderança e resolução de problemas. Busco evoluir continuamente em engenharia de software, backend, automação, inteligência artificial e computação em nuvem.',
      ],
    },
    skills: {
      eyebrow: 'MINHAS FERRAMENTAS E CONHECIMENTOS',
      title: 'Tecnologias',
      description:
        'Tecnologias que implementei, validei em laboratório, estudei ou pretendo aplicar. Selecione uma para conhecer meu contato com ela.',
      categoryLabel: 'Áreas de tecnologia',
      detailsLabel: 'Detalhes da tecnologia',
      selectPrompt: 'Selecione uma tecnologia para conhecer minha experiência ou formação.',
      evidence: {
        implemented: 'Implementei',
        lab: 'Laboratório validado',
        studied: 'Estudei',
        studying: 'Em estudo',
        planned: 'Pretendo aplicar',
      },
    },
    projects: {
      eyebrow: 'SOLUÇÕES QUE DESENVOLVI',
      title: 'Projetos',
      description:
        'Uma seleção de projetos que desenvolvi para transformar necessidades e ideias em soluções práticas.',
      selectionLabel: 'Selecionar projeto',
    },
    experience: {
      eyebrow: 'MINHA TRAJETÓRIA PROFISSIONAL',
      title: 'Experiência',
      description:
        'Minha trajetória reúne experiências em desenvolvimento de software, suporte técnico, gestão de processos e tecnologia, com foco em resolver problemas, melhorar operações e entregar resultados.',
    },
    certifications: {
      eyebrow: 'FORMAÇÃO E APRENDIZADO CONTÍNUO',
      title: 'Formação e certificações',
      description:
        'Minha formação acadêmica e os estudos que aprofundam minhas competências em desenvolvimento de software, engenharia, cloud e tecnologia.',
      degreeLabel: 'Formação acadêmica',
      degreeStatus: 'Concluída',
      certificationLabel: 'Cursos e certificações',
      competenciesLabel: 'Competências',
      viewLabel: 'Visualizar',
      featuredLabel: 'Destaques',
      allLabel: 'Todas',
      categoryLabel: 'Área de conhecimento',
      allCategoriesLabel: 'Todas as áreas',
      ongoingLabel: 'Em desenvolvimento',
      ongoingStatus: 'Em andamento',
    },
    contact: {
      eyebrow: 'VAMOS CONVERSAR?',
      title: 'Tem uma ideia ou oportunidade?',
      description:
        'Se você tem um projeto em mente, uma oportunidade profissional ou quer trocar uma ideia sobre tecnologia, será um prazer conversar.',
      button: 'Entrar em contato',
    },
    navigation: {
      backToTop: 'Voltar ao topo da página',
    },
  },
  en: {
    hero: {
      role: 'Software Developer',
      description: 'Turning code into solutions.',
      contact: 'Get in touch',
      resume: 'Download résumé',
      resumeLabel: 'Download résumé as PDF',
      illustration: 'Illustration of Alexandro Leão using a laptop',
      scrollHint: 'Scroll to explore',
    },
    about: {
      eyebrow: 'WHAT DRIVES ME',
      title: 'About me',
      paragraphs: [
        "I'm a Software Developer with a degree in Systems Analysis and Development, and I believe in using technology to turn real-world problems into efficient solutions.",
        'I enjoy understanding the challenges behind each need and building tools that simplify processes and deliver meaningful results. This approach has led me to develop solutions for sales management, inventory tracking, and personal project organization.',
        "My professional journey has also strengthened my communication, leadership, and problem-solving skills. I'm continuously expanding my knowledge of software engineering, backend development, automation, artificial intelligence, and cloud computing.",
      ],
    },
    skills: {
      eyebrow: 'MY TOOLS AND KNOWLEDGE',
      title: 'Technologies',
      description:
        'Technologies I have implemented, validated in labs, studied, or plan to apply. Select one to learn more.',
      categoryLabel: 'Technology areas',
      detailsLabel: 'Technology details',
      selectPrompt: 'Select a technology to learn about my experience or training.',
      evidence: {
        implemented: 'Implemented',
        lab: 'Validated lab',
        studied: 'Studied',
        studying: 'Currently studying',
        planned: 'Plan to apply',
      },
    },
    projects: {
      eyebrow: 'SOLUTIONS I HAVE BUILT',
      title: 'Projects',
      description:
        'A selection of projects I have built to turn needs and ideas into practical solutions.',
      selectionLabel: 'Select project',
    },
    experience: {
      eyebrow: 'MY PROFESSIONAL JOURNEY',
      title: 'Experience',
      description:
        'My professional journey combines software development, technical support, process management, and technology, with a focus on solving problems, improving operations, and delivering results.',
    },
    certifications: {
      eyebrow: 'EDUCATION AND CONTINUOUS LEARNING',
      title: 'Education and certifications',
      description:
        'My academic background and continuous learning in software development, engineering, cloud computing, and technology.',
      degreeLabel: 'Academic education',
      degreeStatus: 'Completed',
      certificationLabel: 'Courses and certifications',
      competenciesLabel: 'Skills',
      viewLabel: 'View',
      featuredLabel: 'Highlights',
      allLabel: 'All',
      categoryLabel: 'Knowledge area',
      allCategoriesLabel: 'All areas',
      ongoingLabel: 'Currently learning',
      ongoingStatus: 'In progress',
    },
    contact: {
      eyebrow: "LET'S CONNECT",
      title: 'Have an idea or an opportunity?',
      description:
        "If you have a project in mind, a professional opportunity, or simply want to talk about technology, I'd be happy to connect.",
      button: 'Get in touch',
    },
    navigation: {
      backToTop: 'Back to the top of the page',
    },
  },
}

// Shared typography hierarchy for portfolio sections.
const sectionEyebrowClass = 'mb-4 block text-xs font-semibold tracking-[0.2em] text-(--color-primary)'
const sectionHeadingClass = 'font-display text-4xl font-bold tracking-tight sm:text-5xl'
const sectionIntroClass = 'text-base leading-8 text-(--color-text-muted) sm:text-lg'
const subsectionHeadingClass = 'font-display text-xl font-semibold text-(--color-text) sm:text-2xl'
const featuredCertificationIds = new Set([
  'software-engineering',
  'cloud-fundamentals',
  'full-stack-bootcamp',
])

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-language') === 'en'
        ? 'en'
        : 'pt'
    }

    return 'pt'
  })

  const [isAtTop, setIsAtTop] = useState(() => {
    return typeof window === 'undefined' || window.scrollY < 80
  })

  const [showBackToTop, setShowBackToTop] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id)
  const projectTrackRef = useRef<HTMLDivElement>(null)
  const projectCarouselOffsetRef = useRef(0)
  const projectCarouselPointerRef = useRef<{ x: number; y: number } | null>(null)
  const projectCarouselArrowHoverRef = useRef(false)
  const projectCarouselManualFrameRef = useRef<number | null>(null)
  const [certificationView, setCertificationView] = useState<'featured' | 'all'>('featured')
  const [selectedCertificationCategory, setSelectedCertificationCategory] = useState<CertificationCategory | 'all'>('all')
  const certificationCatalogRef = useRef<HTMLDivElement>(null)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const [activeTechnologyCategory, setActiveTechnologyCategory] = useState<CategoryId>('frontend')
  const [selectedTechnologyId, setSelectedTechnologyId] = useState<string | null>(null)
  const technologyGridRef = useRef<HTMLDivElement>(null)
  const technologySelectorRef = useRef<HTMLElement>(null)
  const technologySwipe = useMobileSwipe((direction) => {
    const index = technologyCategories.findIndex(category => category.id === activeTechnologyCategory)
    const next = technologyCategories[index + direction]
    if (!next) return
    setActiveTechnologyCategory(next.id)
    setSelectedTechnologyId(null)
    const option = technologySelectorRef.current?.querySelectorAll<HTMLButtonElement>('button')[index + direction]
    if (option) centerMobileSelection(option, 1024)
  })
  const projectSwipe = useMobileSwipe((direction) => {
    const index = projects.findIndex(project => project.id === selectedProjectId)
    const next = projects[index + direction]
    if (!next) return
    setSelectedProjectId(next.id)
    const option = document.getElementById(`project-option-${next.id}`)
    if (option) centerMobileSelection(option, 1024)
  })

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (event.target instanceof Element && event.target.closest('.smart-header')) return

      if (!technologyGridRef.current?.contains(event.target)) {
        setSelectedTechnologyId(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  useEffect(() => {
    localStorage.setItem('portfolio-language', language)
    document.documentElement.lang =
      language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  useEffect(() => {
    let previousY = window.scrollY
    document.documentElement.dataset.scrollDirection = 'down'

    function handleScroll() {
      const currentY = window.scrollY

      if (Math.abs(currentY - previousY) >= 3) {
        document.documentElement.dataset.scrollDirection = currentY < previousY ? 'up' : 'down'
        previousY = currentY
      }

      setIsAtTop(currentY < 80)

      setShowBackToTop(
        currentY > Math.max(window.innerHeight * 1.5, 900),
      )
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      delete document.documentElement.dataset.scrollDirection
    }
  }, [])

  // Um observador para todas as seções; a entrada se repete ao subir e descer.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal-on-scroll]'),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('reveal-visible', entry.isIntersecting)
        }
      },
      { threshold: 0.08, rootMargin: '-3% 0px -10% 0px' },
    )

    elements.forEach((element) => {
      element.classList.add('reveal-pending')
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      elements.forEach((element) =>
        element.classList.remove('reveal-pending', 'reveal-visible'),
      )
    }
  }, [])

  // Mobile certification lists can be much taller than the viewport. Observe
  // stable, individual blocks instead of fading a single full-height layer.
  useEffect(() => {
    const catalog = certificationCatalogRef.current
    if (!catalog || typeof IntersectionObserver === 'undefined') return
    const desktop = window.matchMedia?.('(min-width: 1024px)')
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const blocks = Array.from(catalog.querySelectorAll<HTMLElement>('[data-certification-mobile-reveal]'))
    let observer: IntersectionObserver | undefined

    const reset = () => {
      observer?.disconnect()
      observer = undefined
      blocks.forEach(block => block.classList.remove('certification-reveal-ready', 'certification-reveal-visible'))
    }
    const sync = () => {
      reset()
      if ((desktop?.matches ?? window.innerWidth >= 1024) || reducedMotion?.matches) return
      const current = new IntersectionObserver(entries => {
        if (observer !== current) return
        for (const entry of entries) {
          entry.target.classList.toggle('certification-reveal-visible', entry.isIntersecting)
          entry.target.classList.add('certification-reveal-ready')
        }
      }, { threshold: 0, rootMargin: '0px' })
      observer = current
      blocks.forEach(block => current.observe(block))
    }

    // Re-register after filters change, including newly mounted cards.
    // Content is visible by default until the observer supplies its geometry.
    sync()
    desktop?.addEventListener?.('change', sync)
    reducedMotion?.addEventListener?.('change', sync)
    return () => {
      desktop?.removeEventListener?.('change', sync)
      reducedMotion?.removeEventListener?.('change', sync)
      reset()
    }
  }, [certificationView, selectedCertificationCategory])

  // Keep each project card mounted once; wrap its visual position for an infinite
  // leftward desktop loop without cloning interactive content or duplicate IDs.
  function positionDesktopProjects(track: HTMLDivElement, offset: number) {
    const panels = Array.from(track.children) as HTMLElement[]
    if (panels.length < 2) return 0

    const measured = panels[1].offsetLeft - panels[0].offsetLeft
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 24
    const step = measured > 0 ? measured : panels[0].getBoundingClientRect().width + gap
    if (step <= 0) return 0

    const cycle = panels.length * step
    const movement = ((offset % cycle) + cycle) % cycle
    const lastPosition = (panels.length - 1) * step

    panels.forEach((panel, index) => {
      let position = (index * step + movement) % cycle
      if (position > lastPosition + 0.001) position -= cycle
      const translation = position - index * step
      panel.style.transform = `translate3d(${translation.toFixed(2)}px, 0, 0)`
    })
    return step
  }

  // Slow leftward movement only while the carousel is visible and not being used.
  useEffect(() => {
    const track = projectTrackRef.current
    if (!track) return

    const desktop = window.matchMedia?.('(min-width: 1024px)')
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let previousTime: number | null = null

    const timer = window.setInterval(() => {
      const now = performance.now()
      const elapsed = previousTime === null ? 0 : Math.min(now - previousTime, 64)
      previousTime = now

      if (!desktop?.matches) {
        for (const card of Array.from(track.children) as HTMLElement[]) card.style.transform = ''
        return
      }

      const bounds = track.getBoundingClientRect()
      const isVisible = bounds.top < window.innerHeight && bounds.bottom > 0
      const pointer = projectCarouselPointerRef.current
      const hovered = pointer && typeof document.elementFromPoint === 'function'
        ? document.elementFromPoint(pointer.x, pointer.y)
        : null
      const hoveredPanel = hovered instanceof Element
        ? hovered.closest<HTMLElement>('[id^="project-panel-"]')
        : null
      const chart = hoveredPanel && track.contains(hoveredPanel)
        ? hoveredPanel.querySelector('figure')
        : null
      const overChartOrActions = Boolean(
        chart && pointer && pointer.y >= chart.getBoundingClientRect().top,
      )
      const keyboardFocus = document.activeElement instanceof HTMLElement &&
        document.activeElement.matches(':focus-visible') &&
        !!document.activeElement.closest('#projects')

      if (
        !reducedMotion?.matches &&
        !document.hidden &&
        isVisible &&
        !overChartOrActions &&
        !projectCarouselArrowHoverRef.current &&
        !keyboardFocus &&
        projectCarouselManualFrameRef.current === null &&
        !document.querySelector('dialog[open]')
      ) {
        // 10 pixels/second, always leftward; modulo wrapping avoids bouncing.
        projectCarouselOffsetRef.current -= elapsed * 0.01
      }
      positionDesktopProjects(track, projectCarouselOffsetRef.current)
    }, 30)

    return () => {
      window.clearInterval(timer)
      if (projectCarouselManualFrameRef.current !== null) {
        window.cancelAnimationFrame(projectCarouselManualFrameRef.current)
        projectCarouselManualFrameRef.current = null
      }
    }
  }, [])

  function scrollDesktopProjects(direction: 1 | -1) {
    const track = projectTrackRef.current
    if (!track) return
    const step = positionDesktopProjects(track, projectCarouselOffsetRef.current)
    if (!step) return

    if (projectCarouselManualFrameRef.current !== null) {
      window.cancelAnimationFrame(projectCarouselManualFrameRef.current)
      projectCarouselManualFrameRef.current = null
    }

    // Right arrow moves to the next card (left); left arrow moves cards right.
    const initial = projectCarouselOffsetRef.current
    const target = initial - direction * step
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      projectCarouselOffsetRef.current = target
      positionDesktopProjects(track, target)
      return
    }

    const started = performance.now()
    const animate = (now: number) => {
      const progress = Math.min(1, (now - started) / 600)
      const eased = 1 - Math.pow(1 - progress, 3)
      projectCarouselOffsetRef.current = initial + (target - initial) * eased
      positionDesktopProjects(track, projectCarouselOffsetRef.current)

      if (progress < 1) {
        projectCarouselManualFrameRef.current = window.requestAnimationFrame(animate)
      } else {
        projectCarouselManualFrameRef.current = null
      }
    }
    projectCarouselManualFrameRef.current = window.requestAnimationFrame(animate)
  }

  const text = translations[language]

  const isDefaultFeaturedView = certificationView === 'featured' && selectedCertificationCategory === 'all'

  const visibleCertifications = certifications.filter(
    (certification) =>
      (certificationView === 'all' || certification.featured) &&
      (!isDefaultFeaturedView || featuredCertificationIds.has(certification.id)) &&
      (selectedCertificationCategory === 'all' || certification.category === selectedCertificationCategory),
  )

  const completedCards = (category: CertificationCategory) =>
    visibleCertifications
      .filter((certification) => certification.category === category)
      .map((certification) => ({ kind: 'completed' as const, certification }))

  const certificationCards = [
    ...completedCards('engineering'),
    ...completedCards('development'),
    ...(!isDefaultFeaturedView && (selectedCertificationCategory === 'all' || selectedCertificationCategory === 'development')
      ? ongoingEducation.map((course) => ({ kind: 'ongoing' as const, course }))
      : []),
    ...completedCards('foundations'),
  ]

  const activeCategory =
    technologyCategories.find((category) => category.id === activeTechnologyCategory) ??
    technologyCategories[0]

  const selectedTechnology = activeCategory.technologies.find(
    (technology) => technology.id === selectedTechnologyId,
  )

  function openRelatedProject(projectId: string) {
    if (!projects.some((project) => project.id === projectId)) return

    const isMobile = window.matchMedia
      ? !window.matchMedia('(min-width: 1024px)').matches
      : window.innerWidth < 1024

    setSelectedProjectId(projectId)
    if (!isMobile && projectTrackRef.current) {
      const index = projects.findIndex((project) => project.id === projectId)
      const step = positionDesktopProjects(projectTrackRef.current, projectCarouselOffsetRef.current)
      if (index >= 0 && step > 0) {
        projectCarouselOffsetRef.current = -index * step
        positionDesktopProjects(projectTrackRef.current, projectCarouselOffsetRef.current)
      }
    }
    window.history.pushState(null, '', isMobile ? '#projects' : `#project-${projectId}`)

    window.requestAnimationFrame(() => {
      const target = document.getElementById(
        isMobile ? 'project-selector' : `project-${projectId}`,
      )
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

      target?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })

      if (isMobile) {
        const option = document.getElementById(`project-option-${projectId}`)
        if (option) centerMobileSelection(option, 1024)
      }
    })
  }

  return (
    <>
      <a
        href="#home"
        onClick={() => document.getElementById('home')?.focus({ preventScroll: true })}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-xl focus:bg-(--color-surface) focus:px-4 focus:py-3 focus:text-(--color-text) focus:outline-2 focus:outline-(--color-primary)"
      >
        {language === 'pt' ? 'Pular para o conteúdo principal' : 'Skip to main content'}
      </a>
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />
      <main
      id="home"
      tabIndex={-1}
      className="min-h-screen bg-(--color-background) text-(--color-text) transition-colors duration-300 focus:outline-none"
    >

      {/* HERO */}
      <section
        aria-labelledby="hero-title"
        className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-12 px-6 pt-32 pb-20 lg:flex-row lg:gap-16 lg:pb-28"
      >
        <div className="flex w-full flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-6 rounded-full border border-(--color-border) bg-(--color-surface) px-4 py-2 text-sm font-medium text-(--color-primary)">
            {text.hero.role}
          </span>

          <h1
            id="hero-title"
            className="font-display mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Alexandro Leão
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-(--color-text-muted)">
            {text.hero.description}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="cta-hover-lift inline-flex items-center justify-center gap-2 rounded-full bg-[#0b3d3e] px-8 py-3 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#082e2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary)"
            >
              <Mail size={18} aria-hidden="true" />
              {text.hero.contact}
            </button>

            <a
              href={
                language === 'pt'
                  ? '/resumes/alexandro-leao-curriculo-pt.pdf'
                  : '/resumes/alexandro-leao-resume-en.pdf'
              }
              download
              aria-label={text.hero.resumeLabel}
              className="cta-hover-lift inline-flex items-center justify-center gap-2 rounded-full border border-(--color-border) bg-(--color-surface) px-8 py-3 font-semibold text-(--color-text-muted) transition-[color,transform] duration-200 hover:text-(--color-text) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary)"
            >
              <Download size={18} aria-hidden="true" />
              {text.hero.resume}
            </a>
          </div>
        </div>

        {/* ILUSTRAÇÃO */}
        <div className="relative isolate flex w-full flex-1 items-center justify-center">
          <div
            aria-hidden="true"
            data-testid="hero-glow"
            className="pointer-events-none absolute inset-x-[13%] inset-y-[13%] -z-10 hidden rounded-full bg-[#235d59]/35 blur-[55px] dark:block"
          />

          <HeroMascot alt={text.hero.illustration} language={language} />
        </div>

        {/* INDICADOR DA HERO — APENAS DESKTOP */}
        <a
          href="#about"
          aria-label={text.hero.scrollHint}
          aria-hidden={!isAtTop}
          tabIndex={isAtTop ? 0 : -1}
          className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap text-(--color-text-muted) transition-opacity duration-500 focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary) md:flex ${
            isAtTop
              ? 'opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <span
            aria-hidden="true"
            className="flex text-xs font-medium tracking-[0.12em] sm:text-sm"
          >
            {Array.from(text.hero.scrollHint).map(
              (letter, index) => (
                <span
                  key={`${language}-${index}`}
                  className="scroll-hint-letter inline-block"
                  style={{
                    animationDelay: `${index * 65}ms`,
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ),
            )}
          </span>

          <ChevronDown
            size={22}
            strokeWidth={1.6}
            aria-hidden="true"
            className="scroll-hint-arrow text-(--color-primary)"
          />
        </a>
      </section>

      {/* SOBRE MIM */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="scroll-mt-12 border-t border-(--color-border) pt-16 pb-10 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal-on-scroll className="flex flex-col items-start">
            <span className={sectionEyebrowClass}>
              {text.about.eyebrow}
            </span>

            <h2
              id="about-title"
              className={sectionHeadingClass}
            >
              {text.about.title}
              <span className="text-(--color-primary)">.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 rounded-full bg-(--color-primary)"
            />

          </div>

          <div data-reveal-on-scroll data-reveal-delay="1" className="space-y-6">
            {text.about.paragraphs.map(
              (paragraph, index) => (
                <p
                  key={index}
                  className={sectionIntroClass}
                >
                  {paragraph}
                </p>
              ),
            )}
          </div>
        </div>
      </section>

      {/* TECNOLOGIAS */}
      <section
        id="skills"
        aria-labelledby="skills-title"
        className="scroll-mt-12 border-t border-(--color-border) py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div data-reveal-on-scroll className="mb-8 max-w-3xl">
            <span className={sectionEyebrowClass}>
              {text.skills.eyebrow}
            </span>
            <h2
              id="skills-title"
              className={sectionHeadingClass}
            >
              {text.skills.title}
              <span className="text-(--color-primary)">.</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-1 w-16 rounded-full bg-(--color-primary)" />
            <p className={`${sectionIntroClass} mt-4`}>
              {text.skills.description}
            </p>
          </div>

          <div data-reveal-on-scroll data-reveal-delay="1" className="grid items-stretch gap-3 lg:grid-cols-[13.625rem_minmax(0,1fr)]">
            <nav
              ref={technologySelectorRef}
              aria-label={text.skills.categoryLabel}
              data-mobile-selection-track
              className="technology-category-nav flex snap-x snap-proximity flex-nowrap gap-2 overflow-x-auto rounded-3xl border border-(--color-border) bg-(--color-surface) p-2 lg:flex-col lg:overflow-visible lg:p-3"
            >
              {technologyCategories.map((category) => {
                const isActive = category.id === activeTechnologyCategory

                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={(event) => {
                      setActiveTechnologyCategory(category.id)
                      setSelectedTechnologyId(null)
                      centerMobileSelection(event.currentTarget, 1024)
                    }}
                    className={`technology-category min-h-10 shrink-0 snap-center whitespace-nowrap rounded-full border px-4 py-2 text-center text-[13px] font-medium leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) lg:min-h-11 lg:w-full lg:flex-1 lg:basis-0 lg:whitespace-normal lg:rounded-xl lg:px-2 lg:py-1.5 lg:leading-tight ${
                      isActive
                        ? 'border-(--color-primary) bg-(--color-background) text-(--color-text)'
                        : 'border-transparent text-(--color-text-muted)'
                    }`}
                  >
                    {category.title[language]}
                  </button>
                )
              })}
            </nav>

            <div data-mobile-swipe="technologies" {...technologySwipe} className="min-w-0 rounded-3xl border border-(--color-border) bg-(--color-surface) p-4 sm:p-5 lg:flex lg:flex-col">
              <h3 className={subsectionHeadingClass}>
                {activeCategory.title[language]}
              </h3>

              <div
                ref={technologyGridRef}
                className={`mt-3 grid grid-cols-2 gap-2.5 ${
                  activeCategory.technologies.length === 11 || activeCategory.technologies.length === 12
                    ? 'sm:grid-cols-4'
                    : activeCategory.technologies.length === 5
                      ? 'sm:grid-cols-3 xl:grid-cols-5'
                      : activeCategory.technologies.length >= 10
                        ? 'sm:grid-cols-5'
                    : activeCategory.technologies.length >= 7
                      ? 'sm:grid-cols-4'
                      : activeCategory.technologies.length === 6 || activeCategory.technologies.length === 3
                        ? 'sm:grid-cols-3'
                        : 'sm:grid-cols-2'
                }`}
              >
                {activeCategory.technologies.map((technology) => {
                  const isSelected = selectedTechnologyId === technology.id

                  return (
                    <button
                      key={technology.id}
                      type="button"
                      aria-pressed={isSelected}
                      aria-controls="technology-detail-panel"
                      onClick={() => setSelectedTechnologyId((current) =>
                        current === technology.id ? null : technology.id
                      )}
                      className={`technology-card group flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border bg-(--color-background) px-2 py-2.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) sm:min-h-22 ${
                        isSelected
                          ? 'technology-card-selected border-(--color-primary)'
                          : 'border-(--color-border)'
                      }`}
                    >
                      <TechnologyIcon icon={technology.icon} />
                      <span className="text-xs font-semibold leading-snug text-(--color-text)">
                        {technology.name}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div
                id="technology-detail-panel"
                role="region"
                aria-label={selectedTechnology
                  ? `${selectedTechnology.name} — ${text.skills.detailsLabel}`
                  : text.skills.detailsLabel}
                aria-live="polite"
                className="mt-4 flex min-h-19 items-center border-t border-(--color-border) pt-3 lg:flex-1"
              >
                {selectedTechnology && (
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h4 className="font-display text-lg font-semibold text-(--color-text)">
                        {selectedTechnology.name}
                      </h4>
                      <span className="rounded-full border border-(--color-border) bg-(--color-background) px-2.5 py-0.5 text-[11px] font-semibold text-(--color-text-muted)">
                        {text.skills.evidence[selectedTechnology.evidence]}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-(--color-text-muted)">
                      {selectedTechnology.description[language]}
                    </p>
                  </div>
                )}
                {!selectedTechnology && (
                  <p className="text-sm text-(--color-text-muted)">{text.skills.selectPrompt}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section
        id="projects"
        aria-labelledby="projects-title"
        className="scroll-mt-12 overflow-x-clip border-t border-(--color-border) pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div data-reveal-on-scroll className="mb-12 max-w-2xl">
            <span className={sectionEyebrowClass}>
              {text.projects.eyebrow}
            </span>

            <h2
              id="projects-title"
              className={sectionHeadingClass}
            >
              {text.projects.title}
              <span className="text-(--color-primary)">.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 rounded-full bg-(--color-primary)"
            />

            <p className={`${sectionIntroClass} mt-6`}>
              {text.projects.description}
            </p>
          </div>

          <div data-reveal-on-scroll data-reveal-delay="1" className="min-w-0 max-w-full">
            <nav
              id="project-selector"
              aria-label={text.projects.selectionLabel}
              data-mobile-selection-track
              className="technology-category-nav mb-5 flex w-full min-w-0 max-w-full scroll-mt-28 snap-x snap-proximity flex-nowrap gap-2 overflow-x-auto overscroll-x-contain rounded-3xl border border-(--color-border) bg-(--color-surface) p-2 touch-pan-x lg:hidden"
            >
              {projects.map((project) => (
                <button
                  key={project.id}
                  id={`project-option-${project.id}`}
                  type="button"
                  aria-pressed={selectedProjectId === project.id}
                  aria-controls={`project-panel-${project.id}`}
                  onClick={(event) => {
                    setSelectedProjectId(project.id)
                    centerMobileSelection(event.currentTarget, 1024)
                  }}
                  className={`min-h-10 shrink-0 snap-center whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) ${
                    selectedProjectId === project.id
                      ? 'border-(--color-primary) bg-(--color-background) text-(--color-primary)'
                      : 'border-(--color-border) text-(--color-text-muted)'
                  }`}
                >
                  {project.nameTranslations?.[language] ?? project.name}
                </button>
              ))}
            </nav>

            <div className="relative lg:grid lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:items-center lg:gap-3">
              <div className="hidden lg:col-start-1 lg:row-start-1 lg:flex lg:items-center lg:justify-center">
                <button
                  type="button"
                  aria-label={language === 'pt' ? 'Projetos anteriores' : 'Previous projects'}
                  onClick={() => scrollDesktopProjects(-1)}
                  onMouseEnter={() => { projectCarouselArrowHoverRef.current = true }}
                  onMouseLeave={() => { projectCarouselArrowHoverRef.current = false }}
                  className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface) text-(--color-text) shadow-lg transition-colors hover:border-(--color-primary) hover:text-(--color-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary)"
                >
                  <ChevronLeft size={23} aria-hidden="true" />
                </button>
              </div>
              <div className="hidden lg:col-start-3 lg:row-start-1 lg:flex lg:items-center lg:justify-center">
                <button
                  type="button"
                  aria-label={language === 'pt' ? 'Próximos projetos' : 'Next projects'}
                  onClick={() => scrollDesktopProjects(1)}
                  onMouseEnter={() => { projectCarouselArrowHoverRef.current = true }}
                  onMouseLeave={() => { projectCarouselArrowHoverRef.current = false }}
                  className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface) text-(--color-text) shadow-lg transition-colors hover:border-(--color-primary) hover:text-(--color-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary)"
                >
                  <ChevronRight size={23} aria-hidden="true" />
                </button>
              </div>
              <div
                id="projects-desktop-carousel"
                data-mobile-swipe="projects"
                {...projectSwipe}
                ref={projectTrackRef}
                onMouseMove={(event) => {
                  projectCarouselPointerRef.current = { x: event.clientX, y: event.clientY }
                }}
                onMouseLeave={() => { projectCarouselPointerRef.current = null }}
                className="grid min-w-0 grid-cols-1 items-stretch gap-6 lg:col-start-2 lg:row-start-1 lg:flex lg:overflow-hidden lg:pb-3 project-desktop-carousel"
              >
                {projects.map((project) => (
                  <div
                    key={project.id}
                    id={'project-panel-' + project.id}
                    className={'min-w-0 ' + (selectedProjectId === project.id ? 'block' : 'hidden') + ' lg:block lg:shrink-0 lg:basis-[48%] xl:basis-[31.5%]'}
                  >
                    <ProjectCard project={project} language={language} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA PROFISSIONAL */}
      <section
        id="experience"
        aria-labelledby="experience-title"
        className="scroll-mt-12 overflow-x-clip border-t border-(--color-border) pt-8 pb-24 sm:pt-10 sm:pb-32"
      >
        <div className="mx-auto w-full min-w-0 max-w-7xl px-6">
          <div data-reveal-on-scroll className="mb-12 max-w-2xl">
            <span className={sectionEyebrowClass}>
              {text.experience.eyebrow}
            </span>

            <h2
              id="experience-title"
              className={sectionHeadingClass}
            >
              {text.experience.title}
              <span className="text-(--color-primary)">.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 rounded-full bg-(--color-primary)"
            />

            <p className={`${sectionIntroClass} mt-6`}>
              {text.experience.description}
            </p>
          </div>

          <div data-reveal-on-scroll data-reveal-delay="1">
            <ExperienceTimeline language={language} onRelatedProjectClick={openRelatedProject} />
          </div>
        </div>
      </section>

      {/* FORMAÇÃO E CERTIFICAÇÕES */}
      <section
        id="certifications"
        aria-labelledby="certifications-title"
        className="scroll-mt-12 border-t border-(--color-border) pt-14 pb-24 sm:pt-16 sm:pb-32"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div data-reveal-on-scroll className="mb-8 max-w-2xl">
            <span className={sectionEyebrowClass}>
              {text.certifications.eyebrow}
            </span>

            <h2
              id="certifications-title"
              className={sectionHeadingClass}
            >
              {text.certifications.title}
              <span className="text-(--color-primary)">.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 rounded-full bg-(--color-primary)"
            />

            <p className={`${sectionIntroClass} mt-6`}>
              {text.certifications.description}
            </p>
          </div>

          {/* GRADUAÇÃO */}
          <div data-reveal-on-scroll data-reveal-delay="1" className="mb-8">
            <h3 className={`${subsectionHeadingClass} mb-3`}>
              {text.certifications.degreeLabel}
            </h3>

            <article className="flex items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 sm:items-center sm:gap-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--color-border) bg-(--color-background) text-(--color-primary)">
                <GraduationCap size={23} strokeWidth={1.7} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-(--color-primary)">
                    {academicEducation.institution}
                  </span>
                  <span className="rounded-full border border-(--color-border) bg-(--color-background) px-2.5 py-0.5 text-xs font-medium text-(--color-text-muted)">
                    {text.certifications.degreeStatus} · {academicEducation.completionYear}
                  </span>
                </div>

                <h4 className="font-display text-base font-bold tracking-tight text-(--color-text) sm:text-lg">
                  {academicEducation.degree[language]}
                </h4>

                <p className="mt-1 max-w-3xl text-xs leading-5 text-(--color-text-muted) sm:text-sm">
                  {academicEducation.summary[language]}
                </p>
              </div>
            </article>
          </div>

          {/* CURSOS E CERTIFICAÇÕES */}
          <div ref={certificationCatalogRef} className="certification-catalog" data-reveal-on-scroll data-reveal-delay="2">
            <div data-certification-mobile-reveal>
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className={subsectionHeadingClass}>
                    {text.certifications.certificationLabel}
                  </h3>

                  <div
                    role="group"
                    aria-label={text.certifications.viewLabel}
                    className="flex gap-1 rounded-full border border-(--color-border) bg-(--color-surface) p-1"
                  >
                    {(['featured', 'all'] as const).map((view) => (
                      <button
                        key={view}
                        type="button"
                        aria-pressed={certificationView === view}
                        aria-controls="certification-results"
                        onClick={() => setCertificationView(view)}
                        className={
                          'min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) ' +
                          (certificationView === view
                            ? 'bg-(--color-background) text-(--color-primary)'
                            : 'text-(--color-text-muted) hover:text-(--color-text)')
                        }
                      >
                        {view === 'featured'
                          ? text.certifications.featuredLabel
                          : text.certifications.allLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  role="group"
                  aria-label={text.certifications.categoryLabel}
                  data-mobile-selection-track
                  className="technology-category-nav mb-4 flex snap-x snap-proximity flex-nowrap gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
                >
                  <button
                    type="button"
                    aria-pressed={selectedCertificationCategory === 'all'}
                    aria-controls="certification-results"
                    onClick={(event) => {
                      setSelectedCertificationCategory('all')
                      centerMobileSelection(event.currentTarget, 640)
                    }}
                    className={
                      'min-h-9 shrink-0 snap-center whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) ' +
                      (selectedCertificationCategory === 'all'
                        ? 'border-(--color-primary) bg-(--color-surface) text-(--color-primary)'
                        : 'border-(--color-border) text-(--color-text-muted) hover:border-(--color-primary)')
                    }
                  >
                    {text.certifications.allCategoriesLabel}
                  </button>
                  {certificationCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={selectedCertificationCategory === category.id}
                      aria-controls="certification-results"
                      onClick={(event) => {
                        setSelectedCertificationCategory(category.id)
                        centerMobileSelection(event.currentTarget, 640)
                      }}
                      className={
                        'min-h-9 shrink-0 snap-center whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) ' +
                        (selectedCertificationCategory === category.id
                          ? 'border-(--color-primary) bg-(--color-surface) text-(--color-primary)'
                          : 'border-(--color-border) text-(--color-text-muted) hover:border-(--color-primary)')
                      }
                    >
                      {category.title[language]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              id="certification-results"
              aria-live="polite"
              className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {certificationCards.map((card) => (
                <div key={card.kind === 'completed' ? card.certification.id : card.course.id} data-certification-mobile-reveal className="min-w-0">
                  {card.kind === 'completed' ? (
                    <CertificationCard
                      certification={card.certification}
                      language={language}
                    />
                  ) : (
                    <article
                      className="group flex h-full min-w-0 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 transition-[transform,border-color] duration-200 hover:border-(--color-primary) motion-safe:hover:-translate-y-0.5"
                    >
                      <div className="mb-3 flex min-h-12 items-start justify-between gap-3">
                        <span className="text-xs font-semibold text-(--color-primary)">
                          {text.certifications.ongoingLabel}
                        </span>
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--color-border) bg-(--color-background) text-(--color-primary)">
                          <BookOpen size={17} aria-hidden="true" />
                        </div>
                      </div>
                      <h4 className="font-display min-h-12 text-base font-bold leading-snug tracking-tight text-(--color-text) sm:min-h-14 sm:text-lg">
                        {card.course.title[language]}
                      </h4>
                      <p className="mt-2 flex-1 text-xs leading-5 text-(--color-text-muted)">
                        {card.course.summary[language]}
                      </p>
                      <div className="mt-4">
                        <h5 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-(--color-text-muted)">
                          {text.certifications.competenciesLabel}
                        </h5>
                        <ul className="flex flex-wrap justify-center gap-1.5">
                          {card.course.skills.map((skill) => (
                            <li
                              key={skill.pt}
                              className="rounded-full border border-(--color-border) bg-(--color-background) px-2 py-1 text-[11px] font-medium text-(--color-text)"
                            >
                              {skill[language]}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-3 flex justify-center border-t border-(--color-border) pt-3">
                        <span className="inline-flex rounded-full border border-(--color-border) px-3 py-1 text-xs font-semibold text-(--color-primary)">
                          {text.certifications.ongoingStatus}
                        </span>
                      </div>
                    </article>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-12 border-t border-(--color-border) py-20 sm:py-28"
      >
        <div data-reveal-on-scroll className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center">
          <span className={sectionEyebrowClass}>
            {text.contact.eyebrow}
          </span>

          <h2
            id="contact-title"
            className={`${sectionHeadingClass} max-w-3xl`}
          >
            {text.contact.title}
          </h2>

          <div
            aria-hidden="true"
            className="mt-6 h-1 w-16 rounded-full bg-(--color-primary)"
          />

          <p className={`${sectionIntroClass} mt-7 max-w-2xl`}>
            {text.contact.description}
          </p>

          <button
            type="button"
            onClick={() => setIsContactModalOpen(true)}
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#0b3d3e] px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#082e2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary)"
          >
            <Mail size={18} aria-hidden="true" />
            {text.contact.button}
          </button>
        </div>
      </section>

      {/* BOTÃO VOLTAR AO TOPO */}
      <a
        href="#home"
        aria-label={text.navigation.backToTop}
        title={text.navigation.backToTop}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`back-to-top fixed right-5 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface) text-(--color-primary) shadow-lg transition-all duration-300 hover:border-(--color-primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary) sm:right-8 sm:bottom-8 ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </a>
      </main>
      <Footer language={language} />
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        language={language}
      />
    </>
  )
}

export default App
