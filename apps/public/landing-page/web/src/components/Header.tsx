import { useState, useEffect } from 'preact/hooks'
import { Navigation } from './Navigation'
import { Link } from '../router/Router'
import { LanguageSwitcher } from './LanguageSwitcher'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Pricing', href: '/pricing' }
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isScrolled, setIsScrolled] = useState(() => {
    // Initialize with current scroll position to prevent flash
    return typeof window !== 'undefined' ? window.scrollY > 20 : false
  })

  useEffect(() => {
    // Handle scroll effect
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 20)
    }

    // Check initial scroll position immediately
    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
    setIsClosing(true)
    setTimeout(() => {
      setIsClosing(false)
    }, 300)
  }

  return (
    <>
      {/* Header spacer to prevent content jump when fixed */}
      {isScrolled && <div className="h-[70px]"></div>}

      <header className={`header-container h-[70px] transition-all duration-300 ease-in-out z-[100] ${isScrolled
        ? 'fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md  border-b border-gray-200'
        : 'relative bg-white'
        } ${(isMenuOpen || isClosing) ? '' : 'shadow-sm border-b border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <div className={` p-1 flex items-center ${(isMenuOpen || isClosing) ? 'invisible' : ''}`}>
              <div className="h-6 w-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded flex items-center justify-center">
                <div className="h-3 w-3 bg-white rounded flex items-center justify-center">
                  <div className="h-1 w-1 bg-blue-600 rounded-sm"></div>
                </div>
              </div>

              <span className="text-[20px] font-bold text-black ms-3">Cortex</span>

              {/* Desktop Navigation */}
              <div className="hidden md:block ms-8">
                <Navigation items={navItems} />
              </div>
            </div>

            <div className="flex items-center gap-x-1">

              <LanguageSwitcher isMenuOpen={isMenuOpen} isClosing={isClosing} />

              <Link
                to="/login"
                className={`hidden md:block text-[16.5px] font-medium text-black cursor-pointer p-1 px-3 rounded hover:bg-gray-100 transition-colors ${(isMenuOpen || isClosing) ? 'invisible' : ''}`}
              >
                Sign In
              </Link>



              {/* Mobile Menu Button */}
              <button
                className={`md:hidden p-1 rounded hover:bg-gray-100 z-[100] ${isMenuOpen ? 'hamburger-open' : ''}`}
                onClick={() => {
                  if (isMenuOpen) {
                    handleCloseMenu()
                  } else {
                    setIsMenuOpen(true)
                  }
                }}
              >
                <div className="w-6 h-6 relative flex items-center justify-center">
                  <div className="hamburger-line line1 w-5 h-0.5 bg-black absolute rounded"></div>
                  <div className="hamburger-line line2 w-5 h-0.5 bg-black absolute rounded"></div>
                  <div className="hamburger-line line3 w-5 h-0.5 bg-black absolute rounded"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Modal */}
      {(isMenuOpen || isClosing) && (
        <div
          className="fixed inset-0 z-[90] bg-white"
          style={{
            animation: isClosing
              ? 'slideUp 0.3s ease-out forwards'
              : 'slideDown 0.3s ease-out forwards'
          }}
        >
          <div className="px-4 py-16">
            <nav className="flex flex-col space-y-4 rtl:text-right">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-[19px] px-4 font-medium text-black hover:text-gray-600"
                  onClick={handleCloseMenu}
                >
                  <span
                    style={{
                      animation: `fadeInUp 0.3s ease-out forwards`,
                      animationDelay: `${0.1 + index * 0.1}s`,
                      opacity: 0
                    }}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}

              {/* Separator */}
              <div className="border-t border-gray-200 my-6" ></div>

              {/* Sign In */}
              <Link
                to="/login"
                className="flex items-center gap-x-3 px-4 font-medium text-black hover:text-gray-600"
                onClick={handleCloseMenu}
              >
                <span
                  style={{
                    animation: `fadeInUp 0.3s ease-out forwards`,
                    animationDelay: `${0.1 + navItems.length * 0.1}s`,
                    opacity: 0
                  }}
                  className="flex items-center gap-x-3"
                >
                  <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12.25 6.625C12.25 5.6625 11.4625 4.875 10.5 4.875C9.5375 4.875 8.75 5.6625 8.75 6.625C8.75 7.5875 9.5375 8.375 10.5 8.375C11.4625 8.375 12.25 7.5875 12.25 6.625ZM7 6.625C7 4.69125 8.56625 3.125 10.5 3.125C12.4338 3.125 14 4.69125 14 6.625C14 8.55875 12.4338 10.125 10.5 10.125C8.56625 10.125 7 8.55875 7 6.625ZM15.75 18.875H17.5C17.5 15.0163 14.3587 11.875 10.5 11.875C6.64125 11.875 3.5 15.0163 3.5 18.875H5.25C5.25 15.9788 7.60375 13.625 10.5 13.625C13.3962 13.625 15.75 15.9788 15.75 18.875Z" fill="#232425"></path>
                  </svg>
                  Sign In
                </span>
              </Link>


              <a
                href="#"
                className="flex items-center gap-x-3 px-4 font-medium text-black hover:text-gray-600"
                style={{
                  animation: `fadeInUp 0.3s ease-out forwards`,
                  animationDelay: `${0.1 + navItems.length * 0.1}s`,
                  opacity: 0
                }}
              >
                <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 3.125C6.16 3.125 2.625 6.66 2.625 11C2.625 15.34 6.16 18.875 10.5 18.875C14.84 18.875 18.375 15.34 18.375 11C18.375 6.66 14.84 3.125 10.5 3.125ZM10.5 17.125C7.1225 17.125 4.375 14.3775 4.375 11C4.375 7.6225 7.1225 4.875 10.5 4.875C13.8775 4.875 16.625 7.6225 16.625 11C16.625 14.3775 13.8775 17.125 10.5 17.125ZM10.5 15.375C11.1041 15.375 11.5938 14.8853 11.5938 14.2812C11.5938 13.6772 11.1041 13.1875 10.5 13.1875C9.89594 13.1875 9.40625 13.6772 9.40625 14.2812C9.40625 14.8853 9.89594 15.375 10.5 15.375ZM7.875 9.03125C7.875 7.70125 9.05625 6.625 10.5 6.625C11.9437 6.625 13.125 7.70125 13.125 9.03125C13.125 10.0025 12.5475 10.58 12.0838 11.035C11.62 11.4987 11.375 11.7612 11.375 12.3125H9.625C9.625 11.0174 10.3244 10.318 10.8397 9.80276L10.85 9.7925C11.235 9.41625 11.375 9.25875 11.375 9.03125C11.375 8.6725 10.9725 8.375 10.5 8.375C10.0275 8.375 9.625 8.6725 9.625 9.03125H7.875Z" fill="#232425"></path>
                </svg>
                Support
              </a>


            </nav>
          </div>
        </div>
      )}
    </>
  )
}