import Radio from './Radio'

const meta = {
  title: 'Radio',
  component: Radio,
  tags: ['autodocs'],
  args: {
    children: 'Radio',
    name: 'radio',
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

export const Group = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Radio name="group" value="1" defaultChecked>
        1
      </Radio>
      <Radio name="group" value="2">
        2
      </Radio>
      <Radio name="group" value="3">
        3
      </Radio>
    </div>
  ),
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
