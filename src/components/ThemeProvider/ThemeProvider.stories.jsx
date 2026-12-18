import ThemeProvider from './ThemeProvider'
import { useTheme } from './theme-context'
import Badge from '../Badge/Badge'
import Button from '../Button/Button'
import Card from '../Card/Card'

function ThemeDemo() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Card style={{ maxWidth: 420 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <strong>Тема: {isDark ? 'тёмная' : 'светлая'}</strong>
          <Badge variant={isDark ? 'primary' : 'neutral'}>{theme}</Badge>
        </div>
        <Button onClick={() => setTheme(isDark ? 'light' : 'dark')}>
          {isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
        </Button>
      </div>
    </Card>
  )
}

const meta = {
  title: 'ThemeProvider',
  component: ThemeProvider,
  tags: ['autodocs'],
  args: {
    defaultTheme: 'light',
  },
  argTypes: {
    defaultTheme: {
      control: 'select',
      options: ['light', 'dark'],
    },
    theme: {
      control: false,
    },
    children: {
      control: false,
    },
    onThemeChange: {
      control: false,
    },
  },
}

export default meta

export const Default = {
  render: (args) => (
    <ThemeProvider key={args.defaultTheme} {...args}>
      <ThemeDemo />
    </ThemeProvider>
  ),
}
