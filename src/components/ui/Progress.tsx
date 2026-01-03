import React from 'react';
interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  color?: string;
  showLabel?: boolean;
}
export function Progress({
  value,
  max = 100,
  className = '',
  color = 'bg-[#00a368]',
  showLabel = false
}: ProgressProps) {
  const percentage = Math.min(Math.max(value / max * 100, 0), 100);
  return <div className={`w-full ${className}`}>
      {showLabel && <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">
            {Math.round(percentage)}%
          </span>
        </div>}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div className={`h-2.5 rounded-full transition-all duration-500 ease-out ${color}`} style={{
        width: `${percentage}%`
      }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}></div>
      </div>
    </div>;
}
