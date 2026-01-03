import React, { useState, createContext, useContext } from 'react';
interface TabsProps {
  defaultValue: string;
  className?: string;
  children: React.ReactNode;
}
interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}
interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}
const TabsContext = createContext<{
  value: string;
  setValue: (value: string) => void;
} | null>(null);
export function Tabs({
  defaultValue,
  className,
  children
}: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  return <TabsContext.Provider value={{
    value,
    setValue
  }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>;
}
export function TabsList({
  children,
  className
}: TabsListProps) {
  return <div className={`inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-500 ${className || ''}`}>
      {children}
    </div>;
}
export function TabsTrigger({
  value,
  children,
  className,
  onClick
}: TabsTriggerProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsTrigger must be used within Tabs');
  const isActive = context.value === value;
  return <button className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${isActive ? 'bg-white text-gray-950 shadow-sm' : 'hover:bg-gray-200/50 hover:text-gray-700'} ${className || ''}`} onClick={() => {
    context.setValue(value);
    onClick?.();
  }}>
      {children}
    </button>;
}
export function TabsContent({
  value,
  children,
  className
}: TabsContentProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsContent must be used within Tabs');
  if (context.value !== value) return null;
  return <div className={`mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 ${className || ''}`}>
      {children}
    </div>;
}
