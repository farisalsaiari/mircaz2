import { h, JSX, ComponentChildren } from 'preact'
import { clsx } from 'clsx'

interface LayoutProps {
  children: ComponentChildren
  sidebar?: ComponentChildren
  header?: ComponentChildren
  className?: string
}

export function Layout({ children, sidebar, header, className }: LayoutProps) {
  return (
    <div className={clsx('min-h-screen bg-gray-50', className)}>
      {header && (
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {header}
          </div>
        </header>
      )}

      <div className="flex">
        {sidebar && (
          <aside className="w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen">
            <div className="p-4">
              {sidebar}
            </div>
          </aside>
        )}

        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
