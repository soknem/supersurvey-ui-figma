import React, { forwardRef } from 'react';
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}
const Label = forwardRef<HTMLLabelElement, LabelProps>(({
  className,
  children,
  required,
  ...props
}, ref) => <label ref={ref} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ''}`} {...props}>
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>);
Label.displayName = 'Label';
export { Label };
