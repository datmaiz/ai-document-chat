import { fn } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '@/components/ui/button'

const meta = {
  title: 'Form/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'default',
    children: 'Primary Button',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete Account',
  },
}

export const Small: Story = {
  args: {
    size: 'default',
    children: 'Default Button',
  },
}

export const Medium: Story = {
  args: {
    size: 'icon',
    children: 'Icon Button',
  },
}

export const Large: Story = {
  args: {
    size: 'icon-lg',
    children: 'Large Icon Button',
  },
}
