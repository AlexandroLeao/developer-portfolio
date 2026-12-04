import type { Meta, StoryObj } from '@storybook/react-vite'
import TechnologyIcon from '../src/components/TechnologyIcon'

const meta = {
  title: 'Portfolio/TechnologyIcon',
  component: TechnologyIcon,
  args: { icon: 'network' },
  render: (args) => <div className="flex items-center gap-3 p-6"><TechnologyIcon {...args} /><span>{args.icon}</span></div>,
} satisfies Meta<typeof TechnologyIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Concept: Story = {}
export const BrandVector: Story = { args: { icon: 'brand-neon' } }
export const LocalFont: Story = { args: { icon: 'devicon-react-original' } }
