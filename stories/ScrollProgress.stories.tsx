import type { Meta, StoryObj } from '@storybook/react-vite'
import ScrollProgress from '../src/components/ScrollProgress'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/ScrollProgress',
  component: ScrollProgress,
  parameters: { docs: { description: { component: "Scroll to the end of the Canvas to check the announced 0–100 reading progress." } } },
  args: { language: 'pt' },
  argTypes: { language: { control: false } },
  render: (args, { globals }) => (
    <main>
      <div className="sticky top-0 z-10 border-b border-(--color-border) bg-(--color-surface) p-4">
        Scroll this fixture to exercise the real progress bar.
        <ScrollProgress {...args} language={storyLanguage(globals.locale)} />
      </div>
      <div className="min-h-[200vh] p-6"><p>Scrollable demonstration content</p></div>
    </main>
  ),
} satisfies Meta<typeof ScrollProgress>
export default meta
type Story = StoryObj<typeof meta>

export const Scrollable: Story = {}
