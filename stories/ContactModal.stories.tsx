import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import ContactModal from '../src/components/ContactModal'
import { storyLanguage } from './locale'

function ContactFixture({ initialOpen, language, onClose }: { initialOpen: boolean; language: 'pt' | 'en'; onClose: () => void }) {
  const [open, setOpen] = useState(initialOpen)
  return (
    <main className="p-6">
      <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-(--color-border) px-4 py-2">{language === 'pt' ? 'Abrir contatos' : 'Open contacts'}</button>
      <ContactModal isOpen={open} language={language} onClose={() => { setOpen(false); onClose() }} />
    </main>
  )
}

const meta = {
  title: 'Portfolio/ContactModal',
  component: ContactModal,
  args: { isOpen: false, onClose: fn(), language: 'pt' },
  argTypes: { language: { control: false }, isOpen: { control: false } },
  render: (args, { globals }) => <ContactFixture key={String(globals.locale) + ':' + String(args.isOpen)} initialOpen={args.isOpen} language={storyLanguage(globals.locale)} onClose={args.onClose} />,
} satisfies Meta<typeof ContactModal>
export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
export const Open: Story = { args: { isOpen: true } }
