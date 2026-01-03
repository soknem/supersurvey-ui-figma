import React, { forwardRef } from 'react';
import { Circle } from 'lucide-react';
const RadioGroup = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({
  className,
  ...props
}, ref) => {
  return <div className={`grid gap-2 ${className || ''}`} {...props} ref={ref} />;
});
RadioGroup.displayName = 'RadioGroup';
interface RadioGroupItemProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
}
const RadioGroupItem = forwardRef<HTMLInputElement, RadioGroupItemProps>(({
  className,
  id,
  ...props
}, ref) => {
  return <div className="flex items-center space-x-2">
        <input type="radio" id={id} className="peer sr-only" ref={ref} {...props} />
        <div className={`
            h-4 w-4 rounded-full border border-slate-900 text-slate-900 ring-offset-white 
            peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-slate-950 peer-focus:ring-offset-2 
            peer-disabled:cursor-not-allowed peer-disabled:opacity-50
            peer-checked:border-[#00a368] peer-checked:text-[#00a368]
            flex items-center justify-center
            ${className || ''}
          `}>
          <Circle className="h-2.5 w-2.5 fill-current text-current opacity-0 peer-checked:opacity-100" />
        </div>
      </div>;
});
RadioGroupItem.displayName = 'RadioGroupItem';
export { RadioGroup, RadioGroupItem };
