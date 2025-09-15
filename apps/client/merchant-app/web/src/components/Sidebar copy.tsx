
import { h } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import { Link, useLocation } from 'react-router-dom';
import { IconComponent, sidebarData } from '../data/sidebarData';

interface SidebarItem {
    id: string;
    label: string;
    icon?: string;
    path?: string;
    children?: SidebarItem[];
}

interface Props {
    isOpen: boolean;
    isCollapsed: boolean;
}

export default function Sidebar({ isOpen, isCollapsed }: Props) {
    const location = useLocation();
    const [menuStack, setMenuStack] = useState<string[]>(['main']);
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});
    const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
    const [hasInteracted, setHasInteracted] = useState(false);

    const currentMenuId = menuStack[menuStack.length - 1];

    const findById = (items: SidebarItem[], id: string): SidebarItem | undefined => {
        for (const item of items) {
            if (item.id === id) return item;
            if (item.children) {
                const found = findById(item.children, id);
                if (found) return found;
            }
        }
        return undefined;
    };

    const currentItems = useMemo(() => {
        return currentMenuId === 'main'
            ? sidebarData
            : findById(sidebarData, currentMenuId)?.children ?? [];
    }, [currentMenuId]);

    const handleMainClick = (item: SidebarItem) => {
        if (item.children) {
            setDirection('forward');
            setMenuStack((prev) => [...prev, item.id]);
            setHasInteracted(true);
        }
    };

    const handleBack = () => {
        setDirection('backward');
        setMenuStack((prev) => prev.slice(0, -1));
        setHasInteracted(true);
    };

    const toggleExpand = (itemId: string) => {
        setExpanded((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
    };

    const slideClasses = hasInteracted
        ? direction === 'forward'
            ? 'animate-slide-left'
            : 'animate-slide-right'
        : '';

    return (
        <aside
            className={`h-screen bg-white border-r transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'
                }`}
        >
            {!isCollapsed && (
                <div class="logo-container hidden md:flex shrink-0 justify-space-between items-center flex-nowrap gap-0.5">
                    <a target="_self" className="text-gray-800 relative interactive-pseudo-protrude interactive--no-background" data-testid="main-logo" href="/u/0/inbox">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 134 36" width="134" height="36" fill="none" role="img" class="logo with-wordmark" aria-labelledby="logo-1-title" style="inline-size: 8.375rem;">
                            <title id="logo-1-title">Proton Mail</title>
                            <path fill="url(#logo-1-a)" fill-rule="evenodd" d="m17.78 14.361.002.001L10 23 0 11.993V7.245a.644.644 0 0 1 1.055-.495l11.095 9.213a2.895 2.895 0 0 0 3.7 0l1.93-1.602Z" clip-rule="evenodd"></path>
                            <path fill="url(#logo-1-b)" d="m22 10.856-4.22 3.505.002.001-5.588 4.936a2.575 2.575 0 0 1-3.35.05L0 11.993v14.11A2.896 2.896 0 0 0 2.897 29H22l2-9.072-2-9.072Z"></path>
                            <path fill="url(#logo-1-c)" fill-rule="evenodd" d="M22 10.86V29h3.103c1.6 0 2.897-1.297 2.897-2.896V7.245a.644.644 0 0 0-1.055-.495L22 10.86Z" clip-rule="evenodd"></path>
                            <path fill="var(--logo-text-proton-color)" d="M38 21.26v3.664h2.56V21.42a1.282 1.282 0 0 1 1.279-1.286h2.624a4.592 4.592 0 0 0 3.261-1.361 4.652 4.652 0 0 0 1.351-3.28c0-1.228-.486-2.41-1.35-3.281a4.603 4.603 0 0 0-3.265-1.358H38v4.58h2.56v-2.159h3.73c.58 0 1.134.232 1.544.644a2.2 2.2 0 0 1 0 3.104c-.41.412-.964.644-1.544.644h-2.71a3.551 3.551 0 0 0-2.528 1.055 3.65 3.65 0 0 0-.776 1.166A3.54 3.54 0 0 0 38 21.259Zm11.47 3.664v-5.583c0-2.279 1.322-4.091 3.97-4.091a5.09 5.09 0 0 1 1.262.14v2.296c-.301-.02-.56-.02-.682-.02-1.402 0-2.005.646-2.005 1.955v5.303H49.47Zm5.994-4.734c0-2.802 2.104-4.937 5.033-4.937 2.929 0 5.033 2.135 5.033 4.937 0 2.802-2.104 4.957-5.033 4.957-2.929 0-5.033-2.158-5.033-4.957Zm7.558 0c0-1.592-1.064-2.722-2.525-2.722-1.465 0-2.525 1.127-2.525 2.722 0 1.612 1.063 2.722 2.525 2.722 1.464 0 2.525-1.113 2.525-2.722Zm10.646 0c0-2.802 2.104-4.937 5.032-4.937 2.926 0 5.03 2.135 5.03 4.937 0 2.802-2.104 4.957-5.03 4.957-2.928 0-5.032-2.158-5.032-4.957Zm7.554 0c0-1.592-1.063-2.722-2.524-2.722-1.462 0-2.525 1.127-2.525 2.722 0 1.612 1.063 2.722 2.525 2.722 1.461 0 2.525-1.113 2.525-2.722Zm3.831 4.734v-5.38c0-2.499 1.583-4.294 4.41-4.294 2.806 0 4.39 1.792 4.39 4.294v5.38h-2.525v-5.18c0-1.39-.623-2.259-1.865-2.259-1.243 0-1.865.867-1.865 2.259v5.18h-2.545Zm-12.147-7.436h-2.747v3.528c0 1.23.44 1.793 1.703 1.793.12 0 .42 0 .802-.02v2.075c-.52.14-.981.223-1.484.223-2.124 0-3.569-1.29-3.569-3.728v-3.87h-1.706v-2.036h.427a1.3 1.3 0 0 0 .489-.097 1.285 1.285 0 0 0 .694-.698 1.28 1.28 0 0 0 .096-.492v-1.918h2.545v3.205h2.747v2.035h.003Z"></path>
                            <path fill="var(--logo-text-product-color)" d="M98.882 11.216h3.575l3.351 8.223c.299.69.554 1.393.769 2.11h.035c.215-.717.471-1.424.769-2.11l3.351-8.223h3.575V24.93h-2.59v-9.187a8.055 8.055 0 0 1 .043-.906h-.043c-.08.323-.186.64-.321.946l-3.713 8.987h-2.148l-3.724-8.987a7.46 7.46 0 0 1-.342-.946h-.04c.029.3.043.603.04.906v9.19h-2.587V11.216Zm24.283 4.666c.75.392 1.37.993 1.786 1.727a5.17 5.17 0 0 1 .652 2.614v4.706h-2.268l-.161-1.413a3.18 3.18 0 0 1-1.252 1.21 3.784 3.784 0 0 1-1.818.42 4.364 4.364 0 0 1-2.291-.62 4.476 4.476 0 0 1-1.648-1.75 5.345 5.345 0 0 1-.603-2.573 4.91 4.91 0 0 1 .655-2.514 4.702 4.702 0 0 1 1.808-1.77 5.141 5.141 0 0 1 2.553-.643 5.391 5.391 0 0 1 2.587.606Zm-.83 6.33c.494-.468.738-1.129.738-2.01a2.746 2.746 0 0 0-.706-1.958 2.455 2.455 0 0 0-.813-.56 2.446 2.446 0 0 0-.967-.198 2.465 2.465 0 0 0-1.781.758 3.05 3.05 0 0 0-.712 1.956c0 .715.253 1.407.712 1.956a2.367 2.367 0 0 0 1.786.755 2.438 2.438 0 0 0 1.743-.698Zm4.666-8.692a1.494 1.494 0 0 1-.356-.497 1.429 1.429 0 0 1-.12-.597 1.488 1.488 0 0 1 .476-1.106 1.617 1.617 0 0 1 2.269 0 1.5 1.5 0 0 1 .353.502c.08.192.123.395.12.604a1.458 1.458 0 0 1-.473 1.095 1.645 1.645 0 0 1-2.269 0Zm2.412 11.409h-2.55v-9.45h2.55v9.45Zm4.411 0h-2.553V11.216h2.553V24.93Z"></path><defs><linearGradient id="logo-1-a" x1="10.507" x2="1.116" y1="23.152" y2="-9.469" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#E3D9FF"></stop>
                                <stop offset="1" stop-color="#7341FF"></stop>
                            </linearGradient><linearGradient id="logo-1-c" x1="37.055" x2="15.455" y1="43.522" y2="-3.075" gradientUnits="userSpaceOnUse">
                                    <stop offset=".271" stop-color="#E3D9FF"></stop>
                                    <stop offset="1" stop-color="#7341FF">
                                    </stop></linearGradient><radialGradient id="logo-1-b" cx="0" cy="0" r="1" gradientTransform="matrix(27.9882 0 0 26.381 23.895 13.077)" gradientUnits="userSpaceOnUse">
                                    <stop offset=".556" stop-color="#6D4AFF"></stop>
                                    <stop offset=".994" stop-color="#AA8EFF">
                                    </stop></radialGradient></defs>
                        </svg>
                    </a>
                    <div class="hidden md:block w-custom h-custom grow-0 shrink-0" style="--w-custom: 2.25rem; --h-custom: 2.25rem;">
                        <button aria-expanded="false" aria-busy="false" data-testid="dropdown-button" class="text-nowrap apps-dropdown-button shrink-0" type="button" title="Proton applications">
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
                        </button>
                    </div>
                </div>
            )}

            <nav className="relative overflow-hidden px-2 py-4 h-[calc(100vh-64px)]">
                <div
                    key={currentMenuId}
                    className={`relative w-full ${slideClasses} transition-transform duration-300`}
                >
                    {menuStack.length > 1 && !isCollapsed && (
                        <button
                            onClick={handleBack}
                            className="text-sm text-gray-600 hover:text-black px-3 py-1 mb-4 block"
                        >
                            ← Back
                        </button>
                    )}

                    {currentItems.map((item) => {
                        const isActive = item.path === location.pathname;
                        const hasChildren = !!item.children?.length;
                        const isExpanded = expanded[item.id];

                        if (menuStack.length === 1 && hasChildren) {
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleMainClick(item)}
                                    className="w-full flex items-center space-x-2 px-3 py-2 rounded hover:bg-gray-100 text-left"
                                >
                                    {item.icon && <IconComponent type={item.icon} />}
                                    {!isCollapsed && <span>{item.label}</span>}
                                </button>
                            );
                        }

                        if (menuStack.length > 1 && hasChildren) {
                            return (
                                <div key={item.id} className="mb-1">
                                    <button
                                        onClick={() => toggleExpand(item.id)}
                                        className="w-full flex justify-between items-center px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded"
                                    >
                                        <div className="flex items-center space-x-2">
                                            {item.icon && <IconComponent type={item.icon} />}
                                            <span>{item.label}</span>
                                        </div>
                                        <span className="text-xs">
                                            {isExpanded ? (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    data-name="chevron-up"
                                                    viewBox="0 0 16 16"
                                                    width="16"
                                                    height="16"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M7.29285 4.29289C7.68337 3.90237 8.31654 3.90237 8.70706 4.29289L14.7071 10.2929L13.2928 11.7071L7.99995 6.41421L2.70706 11.7071L1.29285 10.2929L7.29285 4.29289Z"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    data-name="chevron-down"
                                                    viewBox="0 0 16 16"
                                                    width="16"
                                                    height="16"
                                                    fill="currentColor"
                                                    style={{ transform: 'rotate(180deg)' }}
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M7.29285 4.29289C7.68337 3.90237 8.31654 3.90237 8.70706 4.29289L14.7071 10.2929L13.2928 11.7071L7.99995 6.41421L2.70706 11.7071L1.29285 10.2929L7.29285 4.29289Z"
                                                    />
                                                </svg>
                                            )}
                                        </span>
                                    </button>

                                    <div
                                        className={`ml-6 mt-1 space-y-1 overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        {item.children!.map((child) => (
                                            <Link
                                                key={child.id}
                                                to={child.path!}
                                                className={`flex items-center space-x-2 px-3 py-1 rounded text-sm ${child.path === location.pathname
                                                    ? 'bg-blue-100 text-blue-700 font-medium'
                                                    : 'hover:bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                {child.icon && <IconComponent type={child.icon} />}
                                                <span>{child.label}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            );
                        }

                        if (item.path) {
                            return (
                                <Link
                                    key={item.id}
                                    to={item.path}
                                    className={`flex items-center space-x-2 px-4 py-2 text-sm rounded ${isActive
                                        ? 'bg-blue-100 text-blue-700 font-medium'
                                        : 'hover:bg-gray-100 text-gray-700'
                                        }`}
                                >
                                    {item.icon && <IconComponent type={item.icon} />}
                                    {!isCollapsed && <span>{item.label}</span>}
                                </Link>
                            );
                        }

                        return (
                            <div key={item.id} className="px-4 py-2 text-sm text-gray-500">
                                {item.icon && <IconComponent type={item.icon} />}
                                {!isCollapsed && <span>{item.label}</span>}
                            </div>
                        );
                    })}
                </div>
            </nav>
        </aside>
    );
}