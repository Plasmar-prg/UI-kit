import Avatar from './Avatar'

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%2316a34a'/%3E%3Ccircle cx='80' cy='64' r='28' fill='%23ffffff'/%3E%3Cpath d='M32 148c10-32 30-48 48-48s38 16 48 48' fill='%23ffffff'/%3E%3C/svg%3E"

const meta = {
  title: 'Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: {
    name: 'Иван Петров',
    size: 'medium',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    status: {
      control: 'select',
      options: [undefined, 'online', 'offline', 'busy'],
    },
  },
}

export default meta

export const Initials = {}

export const Image = {
  args: {
    src: imageSrc,
    alt: 'Алексей Смирнов',
    name: 'Алексей Смирнов',
  },
}

export const WithStatus = {
  args: {
    name: 'Анна',
    status: 'online',
  },
}

export const Small = {
  args: {
    size: 'small',
  },
}

export const Large = {
  args: {
    size: 'large',
  },
}
