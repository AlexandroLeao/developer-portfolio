import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import ExperienceCard from '../src/components/ExperienceCard'
import { experiences } from '../src/data/experiences'
import { storyLanguage } from './locale'

const meta = {
  title: 'Portfolio/ExperienceCard',
  component: ExperienceCard,
  parameters: { docs: { description: { component: "The first experience has no related project. The volunteer example exercises the callback with the ID consumed by the portfolio project selector." } } },
  args: { experience: experiences[0], language: 'pt', onRelatedProjectClick: fn() },
  argTypes: { language: { control: false }, experience: { control: false } },
  render: (args, { globals }) => <div className="mx-auto max-w-5xl p-4"><ExperienceCard {...args} language={storyLanguage(globals.locale)} /></div>,
} satisfies Meta<typeof ExperienceCard>
export default meta
type Story = StoryObj<typeof meta>

export const FirstExperience: Story = {}
export const VolunteerExperience: Story = {
  args: { experience: experiences.find((experience) => experience.id === 'kosei-home')! },
  play: async ({ args, canvas, globals, userEvent }) => {
    const label = storyLanguage(globals.locale) === 'en' ? 'View related project' : 'Ver projeto relacionado'
    await userEvent.click(canvas.getByRole('link', { name: label }))
    await expect(args.onRelatedProjectClick).toHaveBeenCalledWith('natsu-matsuri')
  },
}
