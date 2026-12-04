import type { Meta, StoryObj } from '@storybook/react-vite'
import ContactIcon from '../src/components/ContactIcon'

const meta = {
  title: 'Portfolio/ContactIcon',
  component: ContactIcon,
  parameters: { docs: { description: { component: "Decorative channel icon. Provide the accessible link or button name at the call site. Use the controls to compare the four channel icons and their sizes." } } },
  args: { icon: 'mail', size: 23 },
  argTypes: {
    icon: { control: 'select', options: ['mail', 'message-circle', 'github', 'linkedin'] },
    size: { control: { type: 'number', min: 1 }, description: 'Icon width and height in CSS pixels.' },
  },
  render: (args) => <div className="flex items-center gap-3 p-6"><ContactIcon {...args} /><span>{args.icon}</span></div>,
} satisfies Meta<typeof ContactIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Mail: Story = {}
export const Message: Story = { args: { icon: 'message-circle' } }
export const Github: Story = { args: { icon: 'github' } }
export const Linkedin: Story = { args: { icon: 'linkedin' } }
