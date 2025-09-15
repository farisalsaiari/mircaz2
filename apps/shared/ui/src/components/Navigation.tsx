import { h, JSX } from 'preact'
import { Link, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'

interface NavItem {
  label: string
  href: string
  icon?: any
}

interface NavigationProps {
  items: NavItem[]
  className?: string
}

export function Navigation({ items, className }: NavigationProps) {
  let location
  try {
    location = useLocation()
  } catch (error) {
    // Fallback if not in router context
    location = { pathname: '/' }
  }

  return (
    <nav className={clsx('flex space-x-4 rtl:space-x-reverse', className)}>
      {items.map((item) => {
        const isActive = location.pathname === item.href

        return (
          <Link
            key={item.href}
            to={item.href}
            className={clsx(
              'flex items-center text-[16.5px] font-medium transition-colors',
              isActive
                ? 'text-black'
                : 'text-black hover:text-gray-600'
            )}
          >
            {item.icon && (
              <span className="me-2">{item.icon}</span>
            )}
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}