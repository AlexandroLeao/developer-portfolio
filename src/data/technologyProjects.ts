import type { Project } from './projects'

export function findProjectsForTechnology(
  technologyId: string,
  technologyName: string,
  portfolioProjects: Project[],
): Project[] {
  return portfolioProjects.filter((project) => {
    if (project.technologies.includes(technologyName)) return true

    switch (technologyId) {
      case 'tanstack':
        return project.technologies.some((technology) => technology.startsWith('TanStack '))
      case 'rest':
        return /API REST/i.test(project.details.architecture.pt)
      case 'cicd':
        return /integração contínua/i.test(project.details.practices.pt)
      case 'qa':
        return /testes automatizados/i.test(project.details.practices.pt)
      case 'git':
        return /controle de versão|\bGit\b/i.test(project.details.practices.pt)
      case 'github':
        return project.githubUrl.startsWith('https://github.com/')
      // Adventure Files delivery evidence; laboratory skills are not chart slices.
      case 'sql':
        return project.id === 'ami-108' || project.id === 'adventure-files'
      case 'java':
      case 'oauth-oidc':
      case 'postman':
      case 'bdd':
      case 'cypress':
      case 'selenium':
      case 'junit':
      case 'owasp-zap':
      case 'jira':
      case 'kanban':
        return project.id === 'adventure-files'
      case 'vitest':
      case 'vercel':
        return project.id === 'ami-108' || project.id === 'adventure-files'
      // Confirmed by AMI-108 source, tests and deployed service. Keep the
      // existing project showcase technology chips unchanged.
      case 'nodejs':
      case 'openapi':
      case 'neon':
      case 'sql-profiling':
      case 'redis':
      case 'embeddings':
      case 'pgvector':
      case 'rag':
      case 'langchain':
      case 'llm-evaluation':
      case 'langgraph':
      case 'linux':
      case 'bash':
      case 'iam':
      case 'terraform':
      case 'k6':
      case 'structured-logging':
      case 'correlation-ids':
      case 'opentelemetry':
      case 'prometheus':
      case 'grafana':
      case 'tempo':
      case 'kubernetes':
      case 'generative-ai':
      case 'llms':
      case 'applied-ai':
      case 'jest':
      case 'pytest':
        return project.id === 'ami-108'
      default:
        return false
    }
  })
}
