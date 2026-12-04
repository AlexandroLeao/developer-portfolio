import type { Meta, StoryObj } from '@storybook/react-vite'
import Footer from '../src/components/Footer'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/Footer',
  component: Footer,
  parameters: { docs: { description: { component: "The wide and mobile examples share the published contacts and localized link names. Switch the language from the toolbar." } } },
  args: { language: 'pt' },
  argTypes: { language: { control: false } },
  render: (args, { globals }) => <main id="home"><Footer {...args} language={storyLanguage(globals.locale)} /></main>,
} satisfies Meta<typeof Footer>
export default meta
type Story = StoryObj<typeof meta>

export const FooterLinks: Story = {}
export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } }
