import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onCheckedChange?: (checked: boolean) => void;
}
export function Checkbox({
  className,
  label,
  onCheckedChange,
  ...props
}: CheckboxProps) {
  const [isChecked, setIsChecked] = useState(props.checked || props.defaultChecked || false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(e.target.checked);
    onCheckedChange?.(e.target.checked);
    props.onChange?.(e);
  };
  useEffect(() => {
    if (props.checked !== undefined) {
      setIsChecked(props.checked);
    }
  }, [props.checked]);
  return <div className="flex items-center space-x-2">
      <div className="relative flex items-center">
        <input type="checkbox" className={`peer h-4 w-4 shrink-0 rounded-sm border border-gray-300 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a368] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#00a368] data-[state=checked]:text-white appearance-none checked:bg-[#00a368] checked:border-[#00a368] cursor-pointer ${className}`} checked={isChecked} onChange={handleChange} {...props} />
        <Check className="absolute left-0 top-0 h-4 w-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
      </div>
      {label && <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer" onClick={() => setIsChecked(!isChecked)}>
          {label}
        </label>}
    </div>;
}
