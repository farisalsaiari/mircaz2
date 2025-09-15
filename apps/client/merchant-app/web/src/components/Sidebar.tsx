import { useState, useEffect } from 'preact/hooks'
import { Link, useLocation } from 'react-router-dom'

interface SidebarItem {
    id: string
    label: string
    icon: string
    path?: string
    active?: boolean
    hasSubmenu?: boolean
}

const mainItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', icon: 'overview', path: '/' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics' },
    { id: 'products', label: 'Products', icon: 'products' },
    { id: 'orders', label: 'Orders', icon: 'orders', path: '/orders', hasSubmenu: true },
    { id: 'discounts', label: 'Discounts', icon: 'discounts' },
    { id: 'apps', label: 'Apps', icon: 'apps' }
]

const salesChannels: SidebarItem[] = [
    { id: 'facebook', label: 'Facebook', icon: 'facebook' },
    { id: 'online-store', label: 'Online Store', icon: 'store' },
    { id: 'instagram', label: 'Instagram', icon: 'instagram' }
]

const bottomItems: SidebarItem[] = [
    { id: 'settings', label: 'Settings', icon: 'settings', path: '/settings' },
    { id: 'support', label: 'Support', icon: 'support' }
]

const IconComponent = ({ type }: { type: string }) => {
    const icons = {
        overview: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 15v4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v4" />
            </svg>
        ),
        analytics: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        products: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
        orders: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        discounts: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
        ),
        apps: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        facebook: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
        ),
        store: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
        ),
        instagram: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
        ),
        settings: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        support: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }

    return icons[type as keyof typeof icons] || icons.overview
}

interface SidebarProps {
    isOpen: boolean
    isCollapsed: boolean
}

export function Sidebar({ isOpen, isCollapsed }: SidebarProps) {
    const location = useLocation()
    const [activeItem, setActiveItem] = useState('overview')
    const [transitionState, setTransitionState] = useState<'expanded' | 'collapsed' | 'expanding' | 'collapsing'>(
        isCollapsed ? 'collapsed' : 'expanded'
    )

    useEffect(() => {
        if (isCollapsed) {
            setTransitionState('collapsing')
            const timer = setTimeout(() => setTransitionState('collapsed'), 100)
            return () => clearTimeout(timer)
        } else {
            setTransitionState('expanding')
            const timer = setTimeout(() => setTransitionState('expanded'), 100)
            return () => clearTimeout(timer)
        }
    }, [isCollapsed])

    return (
        <div className={`${isCollapsed ? 'w-[65px]' : 'w-[280px]'} bg-white border-r border-gray-200 flex flex-col h-screen transition-all duration-300 lg:relative lg:z-auto fixed left-0 top-0 z-40 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 sidebar-${transitionState}`}>
            {/* Header */}
            <div className={`${isCollapsed ? 'h-[75px] p-4 border-gray-200 flex items-center' : 'h-[75px] p-6 border-gray-200 flex items-center'}`}>
                {/* <div className="h-[75px] p-6 border-gray-200 flex items-center"> */}

                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <div className="w-4 h-4 bg-white rounded-sm"></div>
                        </div>
                        {!isCollapsed && (
                            <div className="sidebar-text">
                                <h1 className="font-semibold text-[15px] text-gray-900">Catalyst</h1>
                                <p className="text-[11px] text-gray-500">Marketing & Sales</p>
                            </div>
                        )}
                    </div>
                    {!isCollapsed && (
                        <button className=" p-1 hover:bg-gray-100 rounded">
                            {/* <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg> */}

                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 5V19M6.2 19H17.8C18.9201 19 19.4802 19 19.908 18.782C20.2843 18.5903 20.5903 18.2843 20.782 17.908C21 17.4802 21 16.9201 21 15.8V8.2C21 7.0799 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V15.8C3 16.9201 3 17.4802 3.21799 17.908C3.40973 18.2843 3.71569 18.5903 4.09202 18.782C4.51984 19 5.07989 19 6.2 19Z" stroke="#919191" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </button>
                    )}
                </div>


            </div>
            <div className="mx-4 h-px bg-gray-200" />



            {/* Main Navigation - Scrollable */}
            <div className="flex-1 overflow-y-auto scrollbar-hide">
                <div className="px-4 py-5">
                    <div className="space-y-1">
                        {!isCollapsed && <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider px-3 mb-3 sidebar-text">MAIN</p>}
                        {mainItems.map((item) => {
                            const isActive = item.path ? location.pathname === item.path : false
                            const className = `w-full flex items-center ${isCollapsed ? 'justify-center px-1' : 'gap-2.5 px-3'} py-2 text-[13px] rounded-lg transition-colors ${isActive
                                ? 'bg-blue-50 text-blue-600 text-[14px] font-medium'
                                : item.path
                                    ? 'text-gray-600 hover:bg-gray-50 text-[14px] font-medium'
                                    : 'text-gray-600 cursor-default text-[14px] font-medium'
                                }`
                            const title = isCollapsed ? item.label : undefined

                            const content = (
                                <>
                                    <IconComponent type={item.icon} />
                                    {!isCollapsed && <span className="flex-1 text-left sidebar-text">{item.label}</span>}
                                    {item.hasSubmenu && !isCollapsed && (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    )}
                                </>
                            )

                            return item.path ? (
                                <Link
                                    key={item.id}
                                    to={item.path}
                                    className={className}
                                    title={title}
                                >
                                    {content}
                                </Link>
                            ) : (
                                <div
                                    key={item.id}
                                    className={className}
                                    title={title}
                                >
                                    {content}
                                </div>
                            )
                        })}
                    </div>

                    {/* Sales Channels */}
                    {!isCollapsed && (
                        <div className="mt-8 space-y-1 sidebar-text">
                            <div className="flex items-center justify-between px-3 mb-3">
                                <p className="text-[11px]  font-medium text-gray-400 uppercase tracking-wider">SALES CHANNELS</p>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                </button>
                            </div>
                            {salesChannels.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveItem(item.id)}
                                    className={`w-full flex items-center  px-3 gap-2.5 py-2 text-[13px] rounded transition-colors ${activeItem === item.id
                                        ? 'text-gray-600 hover:bg-gray-50 text-[14px] font-medium'
                                        : 'text-gray-600 cursor-default text-[14px] font-medium'
                                        }`}
                                >
                                    <IconComponent type={item.icon} />
                                    <span className="flex-1 text-left">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* <div className="mx-4 h-px bg-gray-200" /> */}
            {/* Bottom Items - Fixed at bottom */}
            <div className="">
                <div className={`px-4  pb-1.5  `}>
                    {bottomItems.map((item) => {
                        const isActive = item.path ? location.pathname === item.path : false
                        const className = `w-full flex items-center ${isCollapsed ? 'justify-center px-1' : 'gap-2.5 px-3'} pb-2 pt-1 text-[13px] rounded-lg transition-colors ${isActive
                            ? 'bg-blue-50 text-blue-600 text-[14px] font-medium'
                            : item.path
                                ? 'text-gray-600 hover:bg-gray-50 text-[14px] font-medium'
                                : 'text-gray-600 cursor-default text-[14px] font-medium'
                            }`
                        const title = isCollapsed ? item.label : undefined

                        const content = (
                            <>
                                <IconComponent type={item.icon} />
                                {!isCollapsed && <span className="flex-1 text-left sidebar-text">{item.label}</span>}
                            </>
                        )

                        return item.path ? (
                            <Link
                                key={item.id}
                                to={item.path}
                                className={className}
                                title={title}
                            >
                                {content}
                            </Link>
                        ) : (
                            <div
                                key={item.id}
                                className={className}
                                title={title}
                            >
                                {content}
                            </div>
                        )
                    })}
                </div>

                {/* User Profile */}
                <div className="mx-5 h-px bg-gray-200" />
                <div className={`px-4 ${isCollapsed ? 'py-4' : 'py-3.5'} mb-3`}>
                    <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                        <div className="w-[34px] h-[34px] bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-medium">JB</span>
                        </div>


                        {/* <div className="flex items-center justify-center flex-shrink-0">
              <img
                src="https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png"
                alt="Profile Picture"
                className="w-[34px] h-[34px] rounded-full "
              />
            </div> */}

                        {!isCollapsed && (
                            <>
                                <div className="flex-1 sidebar-text">
                                    <div className="flex items-center gap-2">
                                        <p className="text-[13px] font-medium text-gray-900">John Doe</p>

                                        {/* Verified badge */}
                                        <svg fill="" width="16px" height="16px" viewBox="0 0 24 24" id="check-mark-circle" data-name="Flat Color" xmlns="http://www.w3.org/2000/svg" class=" -mt-[1px]">
                                            <circle id="primary" cx="12" cy="12" r="10" style="fill: #059df5"></circle>
                                            <path id="secondary" d="M11,15.5a1,1,0,0,1-.71-.29l-3-3a1,1,0,1,1,1.42-1.42L11,13.09l4.29-4.3a1,1,0,0,1,1.42,1.42l-5,5A1,1,0,0,1,11,15.5Z" style="fill: white"></path>
                                        </svg>

                                    </div>

                                    <p className="text-xs text-gray-500">john@example.com</p>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                    </svg>

                                </button>



                            </>




                        )}
                    </div>
                </div>
            </div>
        </div >
    )
}
