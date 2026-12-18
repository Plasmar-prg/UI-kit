import Switch from './Switch'

const meta = {
  title: 'Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    children: 'Switch',
    size: 'medium',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
}

export default meta

export const Default = {}

export const Checked = {
  args: { defaultChecked: true },
}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}
