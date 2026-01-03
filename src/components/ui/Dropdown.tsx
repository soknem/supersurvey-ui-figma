import React, { useEffect, useState, useRef, createContext, useContext, cloneElement, isValidElement } from 'react';
import { ChevronDown } from 'lucide-react';
// Context for dropdown state
const DropdownContext = createContext<{
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
} | null>(null);
// Main DropdownMenu component (replaces Dropdown)
export function DropdownMenu({
  children
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  return <DropdownContext.Provider value={{
    isOpen,
    setIsOpen
  }}>
      <div className="relative inline-block text-left" ref={dropdownRef}>
        {children}
      </div>
    </DropdownContext.Provider>;
}
// Trigger component
export function DropdownMenuTrigger({
  children,
  asChild
}: {
  children: React.ReactNode;
  asChild?: boolean;
}) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('DropdownMenuTrigger must be used within DropdownMenu');
  const {
    isOpen,
    setIsOpen
  } = context;
  if (asChild && isValidElement(children)) {
    return cloneElement(children as React.ReactElement<any>, {
      onClick: () => setIsOpen(!isOpen)
    });
  }
  return <button type="button" onClick={() => setIsOpen(!isOpen)} className="inline-flex justify-center items-center">
      {children}
    </button>;
}
// Content component
export function DropdownMenuContent({
  children,
  align = 'end',
  className = ''
}: {
  children: React.ReactNode;
  align?: 'start' | 'end';
  className?: string;
}) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('DropdownMenuContent must be used within DropdownMenu');
  const {
    isOpen,
    setIsOpen
  } = context;
  if (!isOpen) return null;
  return <div className={`absolute ${align === 'end' ? 'right-0' : 'left-0'} mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 animate-in fade-in zoom-in-95 duration-100 ${className}`}>
      <div className="py-1" role="menu" aria-orientation="vertical">
        {children}
      </div>
    </div>;
}
// Label component
export function DropdownMenuLabel({
  children
}: {
  children: React.ReactNode;
}) {
  return <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
      {children}
    </div>;
}
// Item component
export function DropdownMenuItem({
  children,
  onClick,
  disabled = false,
  className = ''
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('DropdownMenuItem must be used within DropdownMenu');
  const {
    setIsOpen
  } = context;
  return <button onClick={() => {
    if (!disabled && onClick) {
      onClick();
      setIsOpen(false);
    }
  }} disabled={disabled} className={`
        group flex w-full items-center px-4 py-2 text-sm text-left
        ${disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}
        ${className}
      `} role="menuitem">
      {children}
    </button>;
}
// Separator component
export function DropdownMenuSeparator() {
  return <div className="border-t border-gray-100 my-1" />;
}
// Legacy Dropdown component for backwards compatibility
interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
}
interface DropdownProps {
  trigger?: React.ReactNode;
  label?: string;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}
export function Dropdown({
  trigger,
  label,
  items,
  align = 'left',
  className = ''
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  return <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger || <button type="button" className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
            {label}
            <ChevronDown className="-mr-1 ml-2 h-5 w-5" aria-hidden="true" />
          </button>}
      </div>

      {isOpen && <div className={`origin-top-${align} absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 animate-in fade-in zoom-in-95 duration-100`}>
          <div className="py-1" role="menu" aria-orientation="vertical">
            {items.map((item, index) => {
          if (item.divider) {
            return <div key={index} className="border-t border-gray-100 my-1"></div>;
          }
          return <button key={index} onClick={() => {
            if (!item.disabled && item.onClick) {
              item.onClick();
              setIsOpen(false);
            }
          }} disabled={item.disabled} className={`
                    group flex w-full items-center px-4 py-2 text-sm
                    ${item.disabled ? 'text-gray-400 cursor-not-allowed' : ''}
                    ${!item.disabled && item.danger ? 'text-red-700 hover:bg-red-50' : ''}
                    ${!item.disabled && !item.danger ? 'text-gray-700 hover:bg-gray-100' : ''}
                  `} role="menuitem">
                  {item.icon && <span className={`mr-3 h-5 w-5 ${item.danger ? 'text-red-500' : 'text-gray-400 group-hover:text-gray-500'}`}>
                      {item.icon}
                    </span>}
                  {item.label}
                </button>;
        })}
          </div>
        </div>}
    </div>;
}
