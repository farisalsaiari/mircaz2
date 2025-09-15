import { useState } from 'preact/hooks'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { Orders } from './pages/Orders'
import { OrderDetail } from './pages/OrderDetail'
import { SettingsPage } from './pages/SettingsPage'
import { Login } from './pages/Login'
import { Verify } from './pages/Verify'
// import { LanguageProvider } from './contexts/LanguageContext'

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const toggleCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  // Get page title and subtitle based on current route
  const getPageInfo = () => {
    const path = location.pathname
    if (path === '/') {
      return { title: 'Dashboard', subtitle: 'Welcome back' }
    } else if (path === '/orders') {
      return { title: 'Orders', subtitle: 'Manage your orders' }
    } else if (path.startsWith('/orders/')) {
      const orderId = path.split('/')[2]
      return { title: `Order #${orderId}`, subtitle: 'Order Details' }
    } else if (path === '/settings') {
      return { title: 'Settings', subtitle: 'Manage your preferences' }
    }
    return { title: 'Dashboard', subtitle: 'Welcome back' }
  }

  const { title, subtitle } = getPageInfo()

  return (
    // <LanguageProvider>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/*" element={
        <div className="flex h-screen bg-gray-100 overflow-hidden">
          <div className="hidden lg:block">
            <Sidebar isOpen={sidebarOpen} isCollapsed={sidebarCollapsed} />
          </div>

          <div className="flex-1 flex flex-col min-w-0">
            <Header
              title={title}
              subtitle={subtitle}
              onToggleSidebar={toggleSidebar}
              onToggleCollapse={toggleCollapse}
              isCollapsed={sidebarCollapsed}
            />

            <div className="flex-1 overflow-y-auto scrollbar-hide">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/payments/orders" element={<Orders />} />
                <Route path="/payments/orders/:id" element={<OrderDetail />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </div>
          </div>

          {/* Mobile sidebar overlay */}
          <div className="lg:hidden">
            <Sidebar isOpen={sidebarOpen} isCollapsed={sidebarCollapsed} />
          </div>
        </div>
      } />
    </Routes>
    // </LanguageProvider>
  )
}
