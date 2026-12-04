import type { Meta, StoryObj } from '@storybook/react-vite'
import ProjectCard from '../src/components/ProjectCard'
import { projects } from '../src/data/projects'
import { storyLanguage } from './locale'

const ami = projects.find((project) => project.id === 'ami-108')!
const adventure = projects.find((project) => project.id === 'adventure-files')!

const meta = {
  title: 'Portfolio/ProjectCard',
  component: ProjectCard,
  parameters: { docs: { description: { component: "Compare the project artwork, repository and demo links, file associations, and the real details trigger for AMI-108 and Adventure Files." } } },
  args: { project: ami, language: 'pt' },
  argTypes: { language: { control: false }, project: { control: false } },
  render: (args, { globals }) => <div className="mx-auto max-w-xl p-4"><ProjectCard {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof ProjectCard>
export default meta
type Story = StoryObj<typeof meta>

export const Ami108: Story = {}
export const AdventureFiles: Story = { args: { project: adventure } }
