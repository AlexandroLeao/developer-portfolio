import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import Header from '../src/components/Header'
import { storyLanguage } from './locale'

function HeaderFixture({ initialLanguage, onLanguageChange }: { initialLanguage: 'pt' | 'en'; onLanguageChange: (language: 'pt' | 'en') => void }) {
  const [language, setLanguage] = useState(initialLanguage)
  function changeLanguage(next: 'pt' | 'en') {
    setLanguage(next)
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('portfolio-language', next)
    onLanguageChange(next)
  }

  return (
    <>
      <Header language={language} onLanguageChange={changeLanguage} />
      <main id="home" className="min-h-screen pt-28">
        {['about', 'skills', 'projects', 'experience', 'certifications', 'contact'].map((id) => (
          <section key={id} id={id} className="min-h-64 p-6"><h2 className="font-display text-xl">{id}</h2></section>
        ))}
      </main>
    </>
  )
}

const meta = {
  title: 'Portfolio/Header',
  component: Header,
  parameters: { docs: { description: { component: "Resize to see the desktop navigation and mobile disclosure. Scroll the fixture to change the header surface. The header controls change local preferences for this Canvas." } } },
  args: { language: 'pt', onLanguageChange: fn() },
  argTypes: { language: { control: false } },
  render: (args, { globals }) => (
    <HeaderFixture key={String(globals.locale) + ':' + String(globals.theme)} initialLanguage={storyLanguage(globals.locale)} onLanguageChange={args.onLanguageChange} />
  ),
} satisfies Meta<typeof Header>
export default meta
type Story = StoryObj<typeof meta>

export const Navigation: Story = {}
export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } }
