import type { Meta, StoryObj } from '@storybook/react-vite'
import TechnologyIcon from '../src/components/TechnologyIcon'

const meta = {
  title: 'Portfolio/TechnologyIcon',
  component: TechnologyIcon,
  parameters: { docs: { description: { component: "Compare a Lucide concept, a local brand vector, and a Devicon glyph. The surrounding technology label supplies its accessible name." } } },
  args: { icon: 'network' },
  argTypes: { icon: { control: 'select', options: ['network', 'brand-neon', 'devicon-react-original'] } },
  render: (args) => <div className="flex items-center gap-3 p-6"><TechnologyIcon {...args} /><span>{args.icon}</span></div>,
} satisfies Meta<typeof TechnologyIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Concept: Story = {}
export const BrandVector: Story = { args: { icon: 'brand-neon' } }
export const LocalFont: Story = { args: { icon: 'devicon-react-original' } }
