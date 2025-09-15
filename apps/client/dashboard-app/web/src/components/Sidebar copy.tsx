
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
    <aside className={`${isCollapsed ? 'w-[65px]' : 'w-[280px]'} bg-white border-r border-gray-200 flex flex-col h-screen transition-all duration-300 lg:relative lg:z-auto fixed left-0 top-0 z-40 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>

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

      <nav className="relative overflow-hidden px-2 py-4 h-[calc(100vh-64px)]">
        <div
          key={currentMenuId}
          className={`relative w-full ${slideClasses} transition-transform duration-300`}
        >
          {menuStack.length > 1 && !isCollapsed && (

            <button
              onClick={handleBack}
              className="flex text-sm text-gray-600 hover:text-black px-3 py-1 mb-4 block"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className=" font-semibold text-[14px] text-black whitespace-nowrap overflow-hidden text-ellipsis">Back</span>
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
    </aside>
  );
}