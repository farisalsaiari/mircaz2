import { useState, useEffect } from 'preact/hooks'
import { Link, useLocation } from 'react-router-dom'

interface SidebarItem {
    id: string
    label: string
    icon: string
    path?: string
    active?: boolean
    hasSubmenu?: boolean
    submenu?: SidebarItem[]
}

const mainItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', icon: 'overview', path: '/' },
    {
        id: 'items',
        label: 'Items & services',
        icon: 'products',
        hasSubmenu: true,
        submenu: [
            {
                id: 'items-list',
                label: 'Items',
                icon: 'products',
                hasSubmenu: true,
                submenu: [
                    { id: 'item-library', label: 'Item library', icon: 'products', path: '/items/library' },
                    { id: 'channel-listing', label: 'Channel listing', icon: 'channel', path: '/items/channels' },
                    { id: 'service-library', label: 'Service library', icon: 'services', path: '/items/services' },
                    { id: 'image-library', label: 'Image library', icon: 'images', path: '/items/images' },
                    { id: 'modifiers', label: 'Modifiers', icon: 'modifiers', path: '/items/modifiers' },
                    { id: 'categories', label: 'Categories', icon: 'categories', path: '/items/categories' },
                    { id: 'discounts', label: 'Discounts', icon: 'discounts', path: '/items/discounts' },
                    { id: 'options', label: 'Options', icon: 'options', path: '/items/options' },
                    { id: 'units', label: 'Units', icon: 'units', path: '/items/units' },
                    { id: 'custom-attributes', label: 'Custom attributes', icon: 'attributes', path: '/items/attributes' },
                    {
                        id: 'settings', label: 'Settings', icon: 'settings', path: '/items/settings', hasSubmenu: true, submenu: [
                            { id: 'item-defaults', label: 'Item defaults', icon: 'settings', path: '/items/settings/item-defaults' },
                            { id: 'dining-options', label: 'Dining options', icon: 'settings', path: '/items/settings/dining-options' },
                            { id: 'comp-void', label: 'Comp and void', icon: 'settings', path: '/items/settings/comp-void' },
                            { id: 'inventory', label: 'Inventory', icon: 'settings', path: '/items/settings/inventory' },
                            { id: 'payment-links', label: 'Payment links', icon: 'settings', path: '/items/settings/payment-links' },
                        ]
                    },
                ]
            },
            { id: 'menus', label: 'Menus', icon: 'menu', path: '/menus' },
            { id: 'inventory', label: 'Inventory management', icon: 'inventory', path: '/inventory' },
            { id: 'gift-cards', label: 'Gift cards', icon: 'gift', path: '/gift-cards' },
            { id: 'subscriptions', label: 'Subscription plans', icon: 'subscription', path: '/subscriptions' },
        ]
    },
    { id: 'customers', label: 'Customers', icon: 'customers', path: '/customers' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics', path: '/analytics' },
    { id: 'marketing', label: 'Marketing', icon: 'marketing', path: '/marketing' },
    { id: 'discounts', label: 'Discounts', icon: 'discounts', path: '/discounts' },
    { id: 'apps', label: 'Apps', icon: 'apps', path: '/apps' },
    {
        id: 'payments',
        label: 'Payments & invoices',
        icon: 'payments',
        hasSubmenu: true,
        submenu: [
            { id: 'transactions', label: 'Transactions', icon: 'payments', path: '/payments/transactions' },
            {
                id: 'payments-orders',
                label: 'Orders',
                icon: 'orders',
                hasSubmenu: true,
                submenu: [
                    { id: 'all-orders', label: 'All orders', icon: 'orders', path: '/payments/orders/all' },
                    { id: 'deliveries', label: 'Deliveries', icon: 'orders', path: '/payments/orders/deliveries' },
                    { id: 'order-partners', label: 'Order partners', icon: 'orders', path: '/payments/orders/partners' },
                    { id: 'fulfilment-settings', label: 'Fulfilment settings', icon: 'settings', path: '/payments/orders/fulfilment-settings' },
                    { id: 'instant-payouts', label: 'payments', icon: 'payments', path: '/payments/orders/instant-payouts' },
                ]
            },
            {
                id: 'payments-invoices',
                label: 'Invoices',
                icon: 'payments',
                hasSubmenu: true,
                submenu: [
                    { id: 'invoices-overview', label: 'Overview', icon: 'payments', path: '/payments/invoices/overview' },
                    { id: 'projects', label: 'Projects', icon: 'payments', path: '/payments/invoices/projects' },
                    { id: 'invoices', label: 'Invoices', icon: 'payments', path: '/payments/invoices/invoices' },
                    { id: 'recurring-series', label: 'Recurring series', icon: 'payments', path: '/payments/invoices/recurring-series' },
                    { id: 'estimates', label: 'Estimates', icon: 'payments', path: '/payments/invoices/estimates' },
                    { id: 'reports', label: 'Reports', icon: 'payments', path: '/payments/invoices/reports' },
                    { id: 'apps', label: 'Apps', icon: 'apps', path: '/payments/invoices/apps' },
                ]
            },
            {
                id: 'virtual-terminal',
                label: 'Virtual terminal',
                icon: 'payments',
                hasSubmenu: true,
                submenu: [
                    { id: 'virtual-terminal-overview', label: 'Overview', icon: 'payments', path: '/payments/virtual-terminal/overview' },
                    { id: 'virtual-terminal-settings', label: 'Settings', icon: 'settings', path: '/payments/virtual-terminal/settings' },
                ]
            },
            {
                id: 'payment-links',
                label: 'Payment links',
                icon: 'payments',
                hasSubmenu: true,
                submenu: [
                    { id: 'payment-links-main', label: 'Payment links', icon: 'payments', path: '/payments/payment-links' },
                    { id: 'payment-links-settings', label: 'Settings', icon: 'settings', path: '/payments/payment-links/settings' },
                ]
            },
            { id: 'subscriptions', label: 'Subscriptions', icon: 'subscription', path: '/payments/subscriptions' },
            { id: 'disputes', label: 'Disputes', icon: 'payments', path: '/payments/disputes' },
            { id: 'risk-manager', label: 'Risk manager', icon: 'payments', path: '/payments/risk-manager' },
        ]
    },
]

const IconComponent = ({ type }: { type: string }) => {
    const icons = {
        overview: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 15v4M12 15v4M16 15v4" />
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
        customers: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
        ),
        analytics: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        marketing: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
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
        store: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
        ),
        pos: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        menu: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        ),
        inventory: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4m0 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
        ),
        gift: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
        ),
        subscription: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
        pending: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        completed: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
        ),
        channel: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v2a1 1 0 01-1 1h-1v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8H3a1 1 0 01-1-1V5a1 1 0 011-1h4z" />
            </svg>
        ),
        services: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        ),
        images: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        modifiers: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
        ),
        categories: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        options: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        units: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
        ),
        attributes: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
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
    const [menuStack, setMenuStack] = useState<string[]>(['main'])

    const currentMenu = menuStack[menuStack.length - 1]

    const findItemById = (items: SidebarItem[], id: string): SidebarItem | null => {
        for (const item of items) {
            if (item.id === id) return item
            if (item.submenu) {
                const found = findItemById(item.submenu, id)
                if (found) return found
            }
        }
        return null
    }

    const navigateToSubmenu = (itemId: string) => {
        setMenuStack([...menuStack, itemId])
    }

    return (
        <div className={`${isCollapsed ? 'w-[65px]' : 'w-[280px]'} bg-white border-r border-gray-200 flex flex-col h-screen transition-all duration-300 lg:relative lg:z-auto fixed left-0 top-0 z-40 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
            {/* Header */}
            <div className={`${isCollapsed ? 'h-[60px] p-4 border-gray-200 flex items-center' : 'h-[60px] p-6 border-gray-200 flex items-center'}`}>
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <div className="w-4 h-4 bg-white rounded-sm"></div>
                        </div>
                        {!isCollapsed && (
                            <div className="sidebar-text">
                                <h1 className="font-semibold text-[20px] text-gray-900">Catalyst</h1>
                            </div>
                        )}
                    </div>
                    {!isCollapsed && (
                        <button className=" p-1 hover:bg-gray-100 rounded">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 5V19M6.2 19H17.8C18.9201 19 19.4802 19 19.908 18.782C20.2843 18.5903 20.5903 18.2843 20.782 17.908C21 17.4802 21 16.9201 21 15.8V8.2C21 7.0799 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V15.8C3 16.9201 3 17.4802 3.21799 17.908C3.40973 18.2843 3.71569 18.5903 4.09202 18.782C4.51984 19 5.07989 19 6.2 19Z" stroke="#919191" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>
            {/* gray line */}
            <div className="mx-4 h-px bg-gray-200" />

            {/* Main Navigation - Scrollable */}
            <div className="flex-1 overflow-y-auto scrollbar-hide">
                <div className="px-4 py-5">
                    <div className="space-y-1 relative overflow-hidden" style={{ height: '100%' }}>
                        <div className="flex transition-transform duration-300 ease-in-out" style={{ width: `${menuStack.length * 100}%`, transform: `translateX(-${(menuStack.length - 1) * 100}%)` }}>

                            {menuStack.map((menuId, idx) => {
                                const items = menuId === 'main' ? mainItems : findItemById(mainItems, menuId)?.submenu || [];
                                let title = menuId === 'main' ? 'MAIN' : findItemById(mainItems, menuId)?.label;
                                if (!title || typeof title !== 'string' || title.trim() === '') title = 'MENU';
                                const isActive = idx === menuStack.length - 1;
                                return (
                                    <div key={menuId} className="w-full flex-shrink-0" style={{ width: '100%' }}>
                                        {/* Submenu header: back arrow and title on the same line, always visible */}
                                        {idx > 0 && isActive && !isCollapsed && (
                                            <div className="flex items-center h-[48px] mb-2 px-1">
                                                <button
                                                    className="flex items-center justify-center text-gray-900 hover:bg-gray-100 rounded-md mr-2"
                                                    style={{ minWidth: 32, minHeight: 32 }}
                                                    aria-label="Back">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                    </svg>
                                                </button>
                                                <span className="font-semibold text-[14px] text-black whitespace-nowrap overflow-hidden text-ellipsis">{title}</span>
                                            </div>
                                        )}
                                        {/* Only show uppercase title for main menu */}
                                        {idx === 0 && (
                                            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider px-3 mb-2">title</p>
                                        )}
                                        {/* Main Links */}
                                        {items.map((item) => {
                                            const isItemActive = item.path ? location.pathname === item.path : false;
                                            const className = `w-full flex items-center ${isCollapsed ? 'justify-center px-1' : 'gap-3 px-3'} py-[8px] text-[14px] rounded-lg transition-colors ${isItemActive
                                                ? 'bg-blue-50 text-blue-600 text-[14px] font-medium'
                                                : item.path || item.hasSubmenu
                                                    ? 'text-gray-600 hover:bg-gray-100 hover:bg-opacity-80 text-[14px] font-medium cursor-pointer'
                                                    : 'text-gray-600 cursor-default text-[13px] font-medium'
                                                }`;
                                            const itemTitle = isCollapsed ? item.label : undefined;
                                            const content = (
                                                <>
                                                    <IconComponent type={item.icon} />
                                                    <span className="flex-1 text-left">{item.label}</span>
                                                    {/* Only show arrow if not main menu */}
                                                    {item.hasSubmenu && idx !== 0 && (
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                        </svg>
                                                    )}
                                                </>
                                            );
                                            if (item.hasSubmenu) {
                                                return (
                                                    <button
                                                        key={item.id}
                                                        onClick={() => navigateToSubmenu(item.id)}
                                                        className={className}
                                                        title={itemTitle}
                                                    >
                                                        {content}
                                                    </button>
                                                );
                                            } else if (item.path) {
                                                return (
                                                    <Link
                                                        key={item.id}
                                                        to={item.path}
                                                        className={className}
                                                        title={itemTitle}
                                                    >
                                                        {content}
                                                    </Link>
                                                );
                                            } else {
                                                return (
                                                    <div
                                                        key={item.id}
                                                        className={className}
                                                        title={itemTitle}
                                                    >
                                                        {content}
                                                    </div>
                                                );
                                            }
                                        })}
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>
            </div>


            {/* Bottom Buttons */}
            <div className="mx-2 h-px bg-gray-200" />
            <div className={`px-4 ${isCollapsed ? 'py-4' : 'py-3.5'} mb-1`}>
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                    {/* Notification Bell */}
                    <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors relative p-1">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-black">
                            <path d="M18 17V11C18 8.39 16.33 6.18 14 5.35V5C14 3.9 13.1 3 12 3C10.9 3 10 3.9 10 5V5.35C7.67 6.18 6 8.39 6 11V17H4V19H10C10 20.1 10.9 21 12 21C13.1 21 14 20.1 14 19H20V17H18ZM8 17V11C8 8.79 9.79 7 12 7C14.21 7 16 8.79 16 11V17H8Z" />
                        </svg>
                        <span className="absolute top-[2px] right-[5px] w-2 h-2 rounded-full bg-blue-500"></span>
                    </button>

                    {!isCollapsed && (
                        <>
                            {/* Chat/Messages */}
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors relative p-1">
                                <svg width="24" height="24" viewBox="0 0 23 23" fill="currentColor" aria-hidden="true" className="text-black">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M10.0017 2.25C5.86452 2.25 2.51066 5.60593 2.51066 9.74567C2.51066 11.013 2.82576 12.2091 3.3822 13.2574L2 17.7523L6.49214 16.3693C7.53978 16.926 8.73514 17.2413 10.0017 17.2413C14.1389 17.2413 17.4928 13.8854 17.4928 9.74567C17.4928 5.60593 14.1389 2.25 10.0017 2.25ZM4.50828 9.74567C4.50828 6.70986 6.96777 4.24885 10.0017 4.24885C13.0357 4.24885 15.4952 6.70986 15.4952 9.74567C15.4952 12.7815 13.0357 15.2425 10.0017 15.2425C8.94878 15.2425 7.96785 14.9471 7.13375 14.435L6.74906 14.1988L5.01894 14.7315L5.55129 13.0003L5.31527 12.6154C4.80354 11.7808 4.50828 10.7993 4.50828 9.74567Z" fill="black" />
                                </svg>
                            </button>

                            {/* Tasks/Clipboard */}
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors relative p-1">
                                <svg width="24" height="24" viewBox="0 0 23 23" fill="currentColor" aria-hidden="true" className="text-black">
                                    <path d="M19,4 C20.6569,4 22,5.34315 22,7 L22,17 C22,18.6569 20.6569,20 19,20 L5,20 C3.34315,20 2,18.6569 2,17 L2,7 C2,5.34315 3.34315,4 5,4 L19,4 Z M20,10 L4,10 L4,17 C4,17.51285 4.38604429,17.9355092 4.88337975,17.9932725 L5,18 L19,18 C19.51285,18 19.9355092,17.613973 19.9932725,17.1166239 L20,17 L20,10 Z M17,13 C17.5523,13 18,13.4477 18,14 C18,14.51285 17.613973,14.9355092 17.1166239,14.9932725 L17,15 L14,15 C13.4477,15 13,14.5523 13,14 C13,13.48715 13.386027,13.0644908 13.8833761,13.0067275 L14,13 L17,13 Z M19,6 L5,6 C4.44772,6 4,6.44772 4,7 L4,8 L20,8 L20,7 C20,6.44772 19.5523,6 19,6 Z" fill="#09244B" />
                                </svg>
                            </button>

                            {/* Help/Question */}
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors relative p-1">
                                <svg width="24" height="24" viewBox="0 0 23 23" fill="currentColor" aria-hidden="true" className="text-black">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 3C7.04 3 3 7.04 3 12C3 16.96 7.04 21 12 21C16.96 21 21 16.96 21 12C21 7.04 16.96 3 12 3ZM12 19C8.14 19 5 15.86 5 12C5 8.14 8.14 5 12 5C15.86 5 19 8.14 19 12C19 15.86 15.86 19 12 19ZM12 17C12.6904 17 13.25 16.4404 13.25 15.75C13.25 15.0596 12.6904 14.5 12 14.5C11.3096 14.5 10.75 15.0596 10.75 15.75C10.75 16.4404 11.3096 17 12 17ZM9 9.75C9 8.23 10.35 7 12 7C13.65 7 15 8.23 15 9.75C15 10.86 14.34 11.52 13.81 12.04C13.28 12.57 13 12.87 13 13.5H11C11 12.0198 11.7993 11.2206 12.3883 10.6317L12.4 10.62C12.84 10.19 13 10.01 13 9.75C13 9.34 12.54 9 12 9C11.46 9 11 9.34 11 9.75H9Z" fill="black" />
                                </svg>
                            </button>

                            {/* More/Settings */}
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors relative p-1">
                                <svg width="24" height="24" viewBox="0 0 23 23" fill="currentColor" aria-hidden="true" className="text-black">
                                    <path d="M14 6C14 7.10457 13.1046 8 12 8C10.8954 8 10 7.10457 10 6C10 4.89543 10.8954 4 12 4C13.1046 4 14 4.89543 14 6Z" fill="#000000" />
                                    <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#000000" />
                                    <path d="M14 18C14 19.1046 13.1046 20 12 20C10.8954 20 10 19.1046 10 18C10 16.8954 10.8954 16 12 16C13.1046 16 14 16.8954 14 18Z" fill="#000000" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}