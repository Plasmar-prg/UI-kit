import Checkbox from './Checkbox'

const meta = {
  title: 'Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    children: 'Checkbox',
    size: 'medium',
    invalid: false,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    invalid: {
      control: 'boolean',
    },
  },
}

export default meta

export const Default = {}

export const Checked = {
  args: { defaultChecked: true },
}

export const Invalid = {
  args: { invalid: true },
}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}
