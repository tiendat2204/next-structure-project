import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ThemeProvider } from 'next-themes'
import { ThemeSwitcher } from './theme-switcher'

const meta = {
  title: 'Theme/ThemeSwitcher',
  component: ThemeSwitcher,
  decorators: [Story => <ThemeProvider attribute='class'><Story /></ThemeProvider>]
} satisfies Meta<typeof ThemeSwitcher>

export default meta

export const Default: StoryObj<typeof meta> = {}
