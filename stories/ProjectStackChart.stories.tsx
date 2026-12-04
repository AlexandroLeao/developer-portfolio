import type { Meta, StoryObj } from '@storybook/react-vite'
import ProjectStackChart from '../src/components/ProjectStackChart'
import { projects } from '../src/data/projects'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/ProjectStackChart',
  component: ProjectStackChart,
  parameters: { docs: { description: { component: "These chart slices count curated file and tool associations that may overlap. Read the legend and snapshot date in either locale." } } },
  args: { project: projects.find((project) => project.id === 'ami-108')!, language: 'pt' },
  argTypes: { language: { control: false }, project: { control: false } },
  render: (args, { globals }) => <div className="mx-auto max-w-xl p-6"><ProjectStackChart {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof ProjectStackChart>
export default meta
type Story = StoryObj<typeof meta>

export const Ami108: Story = {}
export const AdventureFiles: Story = { args: { project: projects.find((project) => project.id === 'adventure-files')! } }
