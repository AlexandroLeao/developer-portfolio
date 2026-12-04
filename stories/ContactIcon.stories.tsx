import type { Meta, StoryObj } from '@storybook/react-vite'
import ContactIcon from '../src/components/ContactIcon'

const meta = {
  title: 'Portfolio/ContactIcon',
  component: ContactIcon,
  args: { icon: 'mail' },
  render: (args) => <div className="flex items-center gap-3 p-6"><ContactIcon {...args} /><span>{args.icon}</span></div>,
} satisfies Meta<typeof ContactIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Mail: Story = {}
export const Message: Story = { args: { icon: 'message-circle' } }
export const Github: Story = { args: { icon: 'github' } }
export const Linkedin: Story = { args: { icon: 'linkedin' } }
