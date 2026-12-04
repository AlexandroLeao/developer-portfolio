import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import ExperienceTimeline from '../src/components/ExperienceTimeline'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/ExperienceTimeline',
  component: ExperienceTimeline,
  args: { language: 'pt', onRelatedProjectClick: fn() },
  argTypes: { language: { control: false } },
  render: (args, { globals }) => <div className="mx-auto max-w-7xl p-4"><ExperienceTimeline {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof ExperienceTimeline>
export default meta
type Story = StoryObj<typeof meta>

export const Timeline: Story = {}
export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } }
