import React, { useState, createContext, useContext } from 'react';
import { ChevronDown, Check } from 'lucide-react';
// Context for Select state
const SelectContext = createContext<{
  value: string;
  onValueChange: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
} | null>(null);
// Main Select component (shadcn/ui style)
export function Select({
  value,
  onValueChange,
  children
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(value || '');
  const handleValueChange = (newValue: string) => {
    setInternalValue(newValue);
    onValueChange?.(newValue);
    setOpen(false);
  };
  return <SelectContext.Provider value={{
    value: value || internalValue,
    onValueChange: handleValueChange,
    open,
    setOpen
  }}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>;
}
// Trigger component
export function SelectTrigger({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectTrigger must be used within Select');
  const {
    open,
    setOpen
  } = context;
  return <button type="button" onClick={() => setOpen(!open)} className={`flex h-10 w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a368] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>;
}
// Value component
export function SelectValue({
  placeholder
}: {
  placeholder?: string;
}) {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectValue must be used within Select');
  const {
    value
  } = context;
  return <span>{value || placeholder}</span>;
}
// Content component
export function SelectContent({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectContent must be used within Select');
  const {
    open,
    setOpen
  } = context;
  if (!open) return null;
  return <>
      <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      <div className={`absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg animate-in fade-in zoom-in-95 ${className}`}>
        {children}
      </div>
    </>;
}
// Item component
export function SelectItem({
  value,
  children,
  className = ''
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectItem must be used within Select');
  const {
    value: selectedValue,
    onValueChange
  } = context;
  const isSelected = selectedValue === value;
  return <div onClick={() => onValueChange(value)} className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-gray-100 focus:bg-gray-100 ${isSelected ? 'bg-gray-50' : ''} ${className}`}>
      {isSelected && <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          <Check className="h-4 w-4" />
        </span>}
      {children}
    </div>;
}
// Legacy Select component for backwards compatibility
interface LegacySelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: {
    value: string;
    label: string;
  }[];
}
export function LegacySelect({
  label,
  error,
  options,
  className,
  ...props
}: LegacySelectProps) {
  return <div className="w-full">
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>}
      <div className="relative">
        <select className={`flex h-10 w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a368] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none ${error ? 'border-red-500' : ''} ${className || ''}`} {...props}>
          {options.map(opt => <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>)}
        </select>
        <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>;
}
