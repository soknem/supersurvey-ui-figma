import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
type AlertVariant = 'default' | 'destructive';
// Main Alert component (shadcn/ui style)
export function Alert({
  variant = 'default',
  className = '',
  children,
  ...props
}: {
  variant?: AlertVariant;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  const variantStyles = {
    default: 'bg-blue-50 border-blue-200 text-blue-800',
    destructive: 'bg-red-50 border-red-200 text-red-800'
  };
  return <div role="alert" className={`relative w-full rounded-lg border p-4 ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>;
}
// AlertTitle component
export function AlertTitle({
  className = '',
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={`mb-1 font-medium leading-none tracking-tight ${className}`} {...props}>
      {children}
    </h5>;
}
// AlertDescription component
export function AlertDescription({
  className = '',
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLParagraphElement>) {
  return <div className={`text-sm [&_p]:leading-relaxed ${className}`} {...props}>
      {children}
    </div>;
}
// Legacy Alert component for backwards compatibility
type LegacyAlertType = 'success' | 'error' | 'warning' | 'info';
interface LegacyAlertProps {
  type?: LegacyAlertType;
  title: string;
  children?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}
export function LegacyAlert({
  type = 'info',
  title,
  children,
  onDismiss,
  className = ''
}: LegacyAlertProps) {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <AlertCircle className="h-5 w-5 text-red-500" />
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <Info className="h-5 w-5 text-blue-500" />
    }
  };
  const style = styles[type];
  return <div className={`rounded-md border p-4 ${style.bg} ${style.border} ${className}`} role="alert">
      <div className="flex">
        <div className="flex-shrink-0">{style.icon}</div>
        <div className="ml-3 flex-1">
          <h3 className={`text-sm font-medium ${style.text}`}>{title}</h3>
          {children && <div className={`mt-2 text-sm ${style.text} opacity-90`}>
              {children}
            </div>}
        </div>
        {onDismiss && <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button type="button" onClick={onDismiss} className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${style.text} hover:bg-white hover:bg-opacity-20`}>
                <span className="sr-only">Dismiss</span>
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>}
      </div>
    </div>;
}
