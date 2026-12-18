import Table from './Table'
import Badge from '../Badge/Badge'

const columns = [
  { key: 'name', title: 'Имя' },
  { key: 'email', title: 'Email' },
  { key: 'role', title: 'Роль' },
  {
    key: 'status',
    title: 'Статус',
    render: (value) => (
      <Badge variant={value === 'active' ? 'primary' : 'neutral'}>
        {value === 'active' ? 'Активен' : 'Неактивен'}
      </Badge>
    ),
  },
]

const data = [
  {
    id: 1,
    name: 'Иван Петров',
    email: 'ivan@example.com',
    role: 'Администратор',
    status: 'active',
  },
  {
    id: 2,
    name: 'Анна Смирнова',
    email: 'anna@example.com',
    role: 'Менеджер',
    status: 'active',
  },
  {
    id: 3,
    name: 'Павел Орлов',
    email: 'pavel@example.com',
    role: 'Пользователь',
    status: 'inactive',
  },
]

const meta = {
  title: 'Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    columns,
    data,
    size: 'medium',
    striped: false,
    hoverable: true,
    emptyText: 'Нет данных',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    striped: {
      control: 'boolean',
    },
    hoverable: {
      control: 'boolean',
    },
    columns: {
      control: false,
    },
    data: {
      control: false,
    },
  },
}

export default meta

export const Default = {}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}

export const Striped = {
  args: { striped: true },
}

export const Empty = {
  args: { data: [] },
}
