// src/App.tsx
import { Router, useRouter } from './router/Router'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Login } from './pages/Login'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/login', component: Login },
  { path: '/pricing', component: () => <div className="container mx-auto px-4 py-16"><h1 className="text-3xl font-bold">Pricing</h1><p>Coming soon...</p></div> }
]

// Pages that should not have header/footer
const standalonePages = ['/login']

function AppContent() {
  const { currentPath } = useRouter()
  const isStandalonePage = standalonePages.includes(currentPath)

  if (isStandalonePage) {
    return (
      <div className="min-h-screen">
        <Router routes={routes} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Router routes={routes} />
      </main>
      <Footer />
    </div>
  )
}

export function App() {
  return <AppContent />
}