import type { Meta, StoryObj } from '@storybook/react-vite'
import HeroMascot from '../src/components/HeroMascot'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/HeroMascot',
  component: HeroMascot,
  parameters: { docs: { description: { component: "Activate the mascot to see the brief poke state. Use reduced motion to check the idle pose and localized status with the real image frames." } } },
  args: { language: 'pt', alt: 'Ilustração do personagem do portfólio' },
  argTypes: { language: { control: false }, alt: { control: false } },
  render: (_args, { globals }) => {
    const language = storyLanguage(globals.locale)
    return <div className="mx-auto max-w-lg p-6"><HeroMascot language={language} alt={language === 'pt' ? 'Ilustração do personagem do portfólio' : 'Portfolio mascot illustration'} /></div>
  },
} satisfies Meta<typeof HeroMascot>
export default meta
type Story = StoryObj<typeof meta>

export const Interactive: Story = {}
