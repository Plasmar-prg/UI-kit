import Badge from './Badge'

const meta = {
  title: 'Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Новинка',
    variant: 'primary',
    size: 'medium',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'neutral', 'danger'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
}

export default meta

export const Default = {}

export const Neutral = {
  args: { variant: 'neutral' },
}

export const Danger = {
  args: { variant: 'danger' },
}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}
