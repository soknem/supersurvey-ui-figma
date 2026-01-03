import React, { useEffect, useRef } from 'react';
interface FocusTrapProps {
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
}
export function FocusTrap({
  children,
  isActive = true,
  className
}: FocusTrapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isActive) return;
    const container = containerRef.current;
    if (!container) return;
    const focusableElements = container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };
    container.addEventListener('keydown', handleTabKey);
    // Focus first element on mount
    if (firstElement) {
      firstElement.focus();
    }
    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }, [isActive]);
  return <div ref={containerRef} className={className}>
      {children}
    </div>;
}
