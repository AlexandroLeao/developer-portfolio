import type { Meta, StoryObj } from '@storybook/react-vite'
import CertificationCard from '../src/components/CertificationCard'
import type { Certification } from '../src/data/certifications'
import { storyLanguage } from './locale'

// Synthetic credential: do not import the real certificate verification codes.
const sample: Certification = {
  id: 'storybook-example',
  title: { pt: 'Certificação de exemplo', en: 'Example certification' },
  issuer: 'Storybook fixture',
  completedAt: '2026-01-01',
  duration: { pt: '20h', en: '20h' },
  category: 'engineering',
  featured: false,
  summary: { pt: 'Dados fictícios para testar a apresentação.', en: 'Synthetic data for presentation testing.' },
  topics: [{ pt: 'Documentação de componentes', en: 'Component documentation' }],
  skills: [{ pt: 'Testes', en: 'Testing' }],
}

const meta = {
  title: 'Portfolio/CertificationCard',
  component: CertificationCard,
  parameters: { docs: { description: { component: "Compare the no-link, direct-link, and manual verification paths. Every credential, URL, and code in these examples is synthetic." } } },
  args: { certification: sample, language: 'pt' },
  argTypes: { language: { control: false }, certification: { control: false } },
  render: (args, { globals }) => <div className="mx-auto max-w-md p-4"><CertificationCard {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof CertificationCard>
export default meta
type Story = StoryObj<typeof meta>

export const NoVerification: Story = {}
export const DirectVerification: Story = { args: { certification: { ...sample, verification: { type: 'direct', url: 'https://example.invalid/certificate' } } } }
export const ManualVerification: Story = { args: { certification: { ...sample, verification: { type: 'manual', portalUrl: 'https://example.invalid/verify', code: 'STORYBOOK-DEMO-NOT-A-CREDENTIAL' } } } }
