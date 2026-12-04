import type { Meta, StoryObj } from '@storybook/react-vite'
import ProjectDetailsDialog from '../src/components/ProjectDetailsDialog'
import { projects } from '../src/data/projects'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/ProjectDetailsDialog',
  component: ProjectDetailsDialog,
  parameters: { docs: { description: { component: "Open the native dialog to check the compact AMI-108 layout or the mobile Adventure Files scroll behavior. Escape restores focus to the trigger." } } },
  args: { project: projects.find((project) => project.id === 'ami-108')!, language: 'pt' },
  argTypes: { language: { control: false }, project: { control: false } },
  render: (args, { globals }) => <div className="mx-auto flex max-w-sm p-6"><ProjectDetailsDialog {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof ProjectDetailsDialog>
export default meta
type Story = StoryObj<typeof meta>

export const Ami108: Story = { globals: { viewport: { value: 'compact', isRotated: false } } }
export const AdventureFiles: Story = {
  args: { project: projects.find((project) => project.id === 'adventure-files')! },
  globals: { viewport: { value: 'mobile', isRotated: false } },
}
