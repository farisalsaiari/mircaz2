import { useState, useEffect } from 'preact/hooks'
import { ComponentChildren } from 'preact'

interface RouteProps {
  path: string
  component: () => any
}

interface RouterProps {
  routes: RouteProps[]
  fallback?: () => any
}

export function Router({ routes, fallback }: RouterProps) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const currentRoute = routes.find(route => route.path === currentPath)
  
  if (currentRoute) {
    return <currentRoute.component />
  }

  if (fallback) {
    const FallbackComponent = fallback
    return <FallbackComponent />
  }

  // Default fallback to home
  const homeRoute = routes.find(route => route.path === '/')
  return homeRoute ? <homeRoute.component /> : <div>Page not found</div>
}

interface LinkProps {
  to: string
  children: ComponentChildren
  className?: string
  onClick?: () => void
}

export function Link({ to, children, className, onClick }: LinkProps) {
  const handleClick = (e: Event) => {
    e.preventDefault()
    window.history.pushState({}, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
    if (onClick) {
      onClick()
    }
  }

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}

export function useRouter() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return { currentPath, navigate }
}
