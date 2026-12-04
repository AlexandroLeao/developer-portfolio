import type { Preview } from '@storybook/react-vite'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    locale: { description: 'Interface language', toolbar: { title: 'Language', items: [{ value: 'pt', title: 'PT-BR' }, { value: 'en', title: 'EN' }] } },
    theme: { description: 'Portfolio theme', toolbar: { title: 'Theme', items: ['light', 'dark'] } },
  },
  initialGlobals: { locale: 'pt', theme: 'light' },
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        mobile: { name: 'Mobile · 375 × 812', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        compact: { name: 'Compact · 1024 × 768', styles: { width: '1024px', height: '768px' }, type: 'desktop' },
        desktop: { name: 'Desktop · 1440 × 900', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
    controls: { expanded: true },
  },
  beforeEach({ globals }) {
    const root = document.documentElement
    const hadDark = root.classList.contains('dark')
    const previousLang = root.lang
    const previousTheme = localStorage.getItem('portfolio-theme')
    const previousLanguage = localStorage.getItem('portfolio-language')
    const previousOverflow = document.body.style.overflow
    const theme = globals.theme === 'dark' ? 'dark' : 'light'
    const locale = globals.locale === 'en' ? 'en' : 'pt'
    root.classList.toggle('dark', theme === 'dark')
    root.lang = locale === 'en' ? 'en' : 'pt-BR'
    localStorage.setItem('portfolio-theme', theme)
    localStorage.setItem('portfolio-language', locale)
    window.scrollTo(0, 0)
    return () => {
      root.classList.toggle('dark', hadDark)
      root.lang = previousLang
      document.body.style.overflow = previousOverflow
      if (previousTheme === null) localStorage.removeItem('portfolio-theme')
      else localStorage.setItem('portfolio-theme', previousTheme)
      if (previousLanguage === null) localStorage.removeItem('portfolio-language')
      else localStorage.setItem('portfolio-language', previousLanguage)
      window.scrollTo(0, 0)
    }
  },
}

export default preview
