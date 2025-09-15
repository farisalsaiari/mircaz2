import { useState, useEffect } from 'preact/hooks'

interface LanguageSwitcherProps {
  isMenuOpen?: boolean
  isClosing?: boolean
}

export function LanguageSwitcher({ isMenuOpen = false, isClosing = false }: LanguageSwitcherProps) {
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false)
  const [isLanguageClosing, setIsLanguageClosing] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('language') || 'en'
    setCurrentLanguage(savedLanguage)
    // Note: Direction is already set in index.html to prevent flash
  }, [])

  const handleCloseLanguageModal = () => {
    setIsLanguageModalOpen(false)
    setIsLanguageClosing(true)
    setTimeout(() => {
      setIsLanguageClosing(false)
    }, 300)
  }

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language)
    localStorage.setItem('language', language)

    // Apply RTL/LTR to document
    if (language === 'ar') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'ar'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = 'en'
    }

    handleCloseLanguageModal()
  }

  return (
    <>
      <button
        className={`flex items-center gap-x-1 p-1 px-2 rounded hover:bg-gray-100 ${(isMenuOpen || isClosing) ? 'invisible' : ''}`}
        onClick={() => setIsLanguageModalOpen(true)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 1C5.9 1 1 5.9 1 12s4.9 11 11 11 11-4.9 11-11S18.1 1 12 1Zm8 11c0 .7-.1 1.4-.3 2-.6-1.5-1.6-3.1-3-4.7l1.8-1.8c1 1.3 1.5 2.8 1.5 4.5ZM6.5 6.5c1.3 0 3.6.8 6 2.9l-3.2 3.2C7.1 9.8 6.5 7.5 6.5 6.5Zm8.1 5c2.3 2.7 2.9 5 2.9 6-1.3 0-3.6-.8-6-2.9l3.1-3.1Zm1.9-6.1-1.9 1.9c-1.6-1.4-3.2-2.4-4.7-3 .7-.2 1.3-.3 2-.3 1.8 0 3.3.5 4.6 1.4ZM4 12c0-.7.1-1.4.3-2 .6 1.5 1.6 3.1 3 4.7l-1.8 1.8C4.5 15.2 4 13.7 4 12Zm3.5 6.6 1.9-1.9c1.6 1.4 3.2 2.4 4.7 3-.7.2-1.3.3-2 .3-1.8 0-3.3-.5-4.6-1.4Z" fill="currentColor" />
        </svg>
        <span className="text-[16px] font-medium text-black">{currentLanguage.toUpperCase()}</span>
      </button>

      {/* Language Switcher Full Page Modal */}
      {(isLanguageModalOpen || isLanguageClosing) && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-[100]"
            onClick={handleCloseLanguageModal}
            style={{
              animation: isLanguageClosing
                ? 'fadeOut 0.3s ease-out forwards'
                : 'fadeIn 0.3s ease-out forwards'
            }}
          />

          {/* Modal Content */}
          <div
            className="fixed inset-0 z-[101] bg-white"
            style={{
              animation: isLanguageClosing
                ? 'slideUp 0.3s ease-out forwards'
                : 'slideDown 0.3s ease-out forwards'
            }}
          >
            {/* Header with Close Button */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Select Language</h2>
              <button
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                onClick={handleCloseLanguageModal}
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-md mx-auto space-y-6">
                <p className="text-center text-gray-600 mb-8">
                  Choose your preferred language for the best experience
                </p>

                <div className="space-y-4">
                  <button
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 transform hover:scale-[1.02] ${currentLanguage === 'en'
                      ? 'border-blue-600 bg-blue-50 '
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    onClick={() => handleLanguageChange('en')}
                    style={{
                      animation: `fadeInUp 0.4s ease-out forwards`,
                      animationDelay: '0.1s',
                      opacity: 0
                    }}
                  >
                    <div className="flex items-center gap-x-4 ">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <span className="text-[22px]">🇺🇸</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[16px] font-semibold text-gray-900">English</span>
                        {/* <p className="text-sm text-gray-500">Default language</p> */}
                      </div>
                    </div>
                    {currentLanguage === 'en' && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>

                  <button
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 transform hover:scale-[1.02] ${currentLanguage === 'ar'
                      ? 'border-blue-600 bg-blue-50 '
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    onClick={() => handleLanguageChange('ar')}
                    style={{
                      animation: `fadeInUp 0.4s ease-out forwards`,
                      animationDelay: '0.2s',
                      opacity: 0
                    }}
                  >
                    <div className="flex items-center gap-x-4">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <span className="text-[22px]">🇸🇦</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[16px] font-semibold text-gray-900">العربية</span>
                        {/* <p className="text-sm text-gray-500">Arabic language</p> */}
                      </div>
                    </div>
                    {currentLanguage === 'ar' && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                </div>

                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    💡 Your language preference will be saved for future visits
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}