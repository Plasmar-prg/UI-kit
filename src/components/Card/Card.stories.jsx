import Card from './Card'

const meta = {
  title: 'Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    children: 'Card content',
    variant: 'default',
    padding: 'medium',
    hoverable: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'filled'],
    },
    padding: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    hoverable: {
      control: 'boolean',
    },
  },
}

export default meta

export const Default = {}

export const Outline = {
  args: { variant: 'outline' },
}

export const Filled = {
  args: { variant: 'filled' },
}

export const Hoverable = {
  args: { hoverable: true },
}

export const Large = {
  args: { padding: 'large' },
}
