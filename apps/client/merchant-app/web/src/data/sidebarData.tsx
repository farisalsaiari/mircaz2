
import { h, JSX } from 'preact';

export interface SidebarItem {
    id: string;
    label: string;
    icon?: string;
    path?: string;
    children?: SidebarItem[];
}

export const IconComponent = ({ type }: { type: string }): JSX.Element => {
    const icons: { [key: string]: JSX.Element } = {
        overview: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 15v4M12 15v4M16 15v4"
                />
            </svg>
        ),
        products: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
            </svg>
        ),
        orders: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
            </svg>
        ),
        customers: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
            </svg>
        ),
        analytics: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
            </svg>
        ),
        marketing: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                />
            </svg>
        ),
        discounts: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
            </svg>
        ),
        apps: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a bendy2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
            </svg>
        ),
        store: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
            </svg>
        ),
        pos: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
            </svg>
        ),
        menu: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                />
            </svg>
        ),
        inventory: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4m0 0l4-4m0 0l4 4m-4-4v12"
                />
            </svg>
        ),
        gift: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                />
            </svg>
        ),
        subscription: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
            </svg>
        ),
        pending: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        completed: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        settings: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
            </svg>
        ),
        support: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        channel: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v2a1 1 0 01-1 1h-1v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8H3a1 1 0 01-1-1V5a1 1 0 011-1h4z"
                />
            </svg>
        ),
        services: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
            </svg>
        ),
        images: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
            </svg>
        ),
        modifiers: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
                />
            </svg>
        ),
        categories: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
            </svg>
        ),
        options: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
            </svg>
        ),
        units: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                />
            </svg>
        ),
        attributes: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
            </svg>
        ),
    };

    return icons[type] || icons.overview;
};

export const sidebarData: SidebarItem[] = [
    {
        id: 'overview',
        label: 'Overview',
        icon: 'overview',
        path: '/',
    },
    {
        id: 'items',
        label: 'Items & services',
        icon: 'products',
        children: [
            {
                id: 'items-list',
                label: 'Items',
                icon: 'products',
                children: [
                    {
                        id: 'item-library',
                        label: 'Item library',
                        icon: 'products',
                        path: '/items/library',
                    },
                    {
                        id: 'channel-listing',
                        label: 'Channel listing',
                        icon: 'channel',
                        path: '/items/channels',
                    },
                    {
                        id: 'service-library',
                        label: 'Service library',
                        icon: 'services',
                        path: '/items/services',
                    },
                    {
                        id: 'image-library',
                        label: 'Image library',
                        icon: 'images',
                        path: '/items/images',
                    },
                    {
                        id: 'modifiers',
                        label: 'Modifiers',
                        icon: 'modifiers',
                        path: '/items/modifiers',
                    },
                    {
                        id: 'categories',
                        label: 'Categories',
                        icon: 'categories',
                        path: '/items/categories',
                    },
                    {
                        id: 'discounts',
                        label: 'Discounts',
                        icon: 'discounts',
                        path: '/items/discounts',
                    },
                    {
                        id: 'options',
                        label: 'Options',
                        icon: 'options',
                        path: '/items/options',
                    },
                    {
                        id: 'units',
                        label: 'Units',
                        icon: 'units',
                        path: '/items/units',
                    },
                    {
                        id: 'custom-attributes',
                        label: 'Custom attributes',
                        icon: 'attributes',
                        path: '/items/attributes',
                    },
                    {
                        id: 'settings',
                        label: 'Settings',
                        icon: 'settings',
                        path: '/items/settings',
                        children: [
                            {
                                id: 'item-defaults',
                                label: 'Item defaults',
                                icon: 'settings',
                                path: '/items/settings/item-defaults',
                            },
                            {
                                id: 'dining-options',
                                label: 'Dining options',
                                icon: 'settings',
                                path: '/items/settings/dining-options',
                            },
                            {
                                id: 'comp-void',
                                label: 'Comp and void',
                                icon: 'settings',
                                path: '/items/settings/comp-void',
                            },
                            {
                                id: 'inventory',
                                label: 'Inventory',
                                icon: 'settings',
                                path: '/items/settings/inventory',
                            },
                            {
                                id: 'payment-links',
                                label: 'Payment links',
                                icon: 'settings',
                                path: '/items/settings/payment-links',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'menus',
                label: 'Menus',
                icon: 'menu',
                path: '/menus',
            },
            {
                id: 'inventory',
                label: 'Inventory management',
                icon: 'inventory',
                path: '/inventory',
            },
            {
                id: 'gift-cards',
                label: 'Gift cards',
                icon: 'gift',
                path: '/gift-cards',
            },
            {
                id: 'subscriptions',
                label: 'Subscription plans',
                icon: 'subscription',
                path: '/subscriptions',
            },
        ],
    },
    {
        id: 'customers',
        label: 'Customers',
        icon: 'customers',
        path: '/customers',
    },
    {
        id: 'analytics',
        label: 'Analytics',
        icon: 'analytics',
        path: '/analytics',
    },
    {
        id: 'marketing',
        label: 'Marketing',
        icon: 'marketing',
        path: '/marketing',
    },
    {
        id: 'discounts',
        label: 'Discounts',
        icon: 'discounts',
        path: '/discounts',
    },
    {
        id: 'apps',
        label: 'Apps',
        icon: 'apps',
        path: '/apps',
    },
    {
        id: 'payments',
        label: 'Payments & invoices',
        icon: 'payments',
        children: [
            {
                id: 'transactions',
                label: 'Transactions',
                icon: 'payments',
                path: '/payments/transactions',
            },
            {
                id: 'payments-orders',
                label: 'Orders',
                icon: 'orders',
                children: [
                    {
                        id: 'all-orders',
                        label: 'All orders',
                        icon: 'orders',
                        path: '/payments/orders/all',
                    },
                    {
                        id: 'deliveries',
                        label: 'Deliveries',
                        icon: 'orders',
                        path: '/payments/orders/deliveries',
                    },
                    {
                        id: 'order-partners',
                        label: 'Order partners',
                        icon: 'orders',
                        path: '/payments/orders/partners',
                    },
                    {
                        id: 'fulfilment-settings',
                        label: 'Fulfilment settings',
                        icon: 'settings',
                        path: '/payments/orders/fulfilment-settings',
                    },
                    {
                        id: 'instant-payouts',
                        label: 'Instant payouts',
                        icon: 'payments',
                        path: '/payments/orders/instant-payouts',
                    },
                ],
            },
            {
                id: 'payments-invoices',
                label: 'Invoices',
                icon: 'payments',
                children: [
                    {
                        id: 'invoices-overview',
                        label: 'Overview',
                        icon: 'payments',
                        path: '/payments/invoices/overview',
                    },
                    {
                        id: 'projects',
                        label: 'Projects',
                        icon: 'payments',
                        path: '/payments/invoices/projects',
                    },
                    {
                        id: 'invoices',
                        label: 'Invoices',
                        icon: 'payments',
                        path: '/payments/invoices/invoices',
                    },
                    {
                        id: 'recurring-series',
                        label: 'Recurring series',
                        icon: 'payments',
                        path: '/payments/invoices/recurring-series',
                    },
                    {
                        id: 'estimates',
                        label: 'Estimates',
                        icon: 'payments',
                        path: '/payments/invoices/estimates',
                    },
                    {
                        id: 'reports',
                        label: 'Reports',
                        icon: 'payments',
                        path: '/payments/invoices/reports',
                    },
                    {
                        id: 'apps',
                        label: 'Apps',
                        icon: 'apps',
                        path: '/payments/invoices/apps',
                    },
                ],
            },
            {
                id: 'virtual-terminal',
                label: 'Virtual terminal',
                icon: 'payments',
                children: [
                    {
                        id: 'virtual-terminal-overview',
                        label: 'Overview',
                        icon: 'payments',
                        path: '/payments/virtual-terminal/overview',
                    },
                    {
                        id: 'virtual-terminal-settings',
                        label: 'Settings',
                        icon: 'settings',
                        path: '/payments/virtual-terminal/settings',
                    },
                ],
            },
            {
                id: 'payment-links',
                label: 'Payment links',
                icon: 'payments',
                children: [
                    {
                        id: 'payment-links-main',
                        label: 'Payment links',
                        icon: 'payments',
                        path: '/payments/payment-links',
                    },
                    {
                        id: 'payment-links-settings',
                        label: 'Settings',
                        icon: 'settings',
                        path: '/payments/payment-links/settings',
                    },
                ],
            },
            {
                id: 'subscriptions',
                label: 'Subscriptions',
                icon: 'subscription',
                path: '/payments/subscriptions',
            },
            {
                id: 'disputes',
                label: 'Disputes',
                icon: 'payments',
                path: '/payments/disputes',
            },
            {
                id: 'risk-manager',
                label: 'Risk manager',
                icon: 'payments',
                path: '/payments/risk-manager',
            },
        ],
    },
];

export default sidebarData;