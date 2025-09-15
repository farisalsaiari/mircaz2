import { Link, useRouter } from '../router/Router'

interface NavItem {
  label: string
  href: string
}

interface NavigationProps {
  items: NavItem[]
  className?: string
}

export function Navigation({ items, className }: NavigationProps) {
  const { currentPath } = useRouter()

  return (
    <nav className={`flex space-x-4 rtl:space-x-reverse ${className || ''}`}>
      {items.map((item) => {
        const isActive = currentPath === item.href

        return (
          <Link
            key={item.href}
            to={item.href}
            className={`flex items-center text-[16.5px] font-medium transition-colors ${
              isActive
                ? 'text-blue-600 font-semibold'
                : 'text-black hover:text-gray-600'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
