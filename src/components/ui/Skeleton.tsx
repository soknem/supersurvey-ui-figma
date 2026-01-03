import React from 'react';
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}
export function Skeleton({
  className = '',
  variant = 'text',
  width,
  height
}: SkeletonProps) {
  const baseClasses = 'animate-pulse bg-gray-200';
  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-md'
  };
  const style = {
    width: width,
    height: height
  };
  return <div className={`${baseClasses} ${variantClasses[variant]} ${className}`} style={style} aria-hidden="true" />;
}
export function CardSkeleton() {
  return <div className="border rounded-lg p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="space-y-2 flex-1">
          <Skeleton variant="text" height={20} width="60%" />
          <Skeleton variant="text" height={16} width="40%" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton variant="text" height={16} width="100%" />
        <Skeleton variant="text" height={16} width="90%" />
        <Skeleton variant="text" height={16} width="80%" />
      </div>
    </div>;
}
export function TableSkeleton({
  rows = 5
}: {
  rows?: number;
}) {
  return <div className="w-full">
      <div className="flex space-x-4 mb-4">
        <Skeleton variant="text" height={40} width={200} />
        <div className="flex-1" />
        <Skeleton variant="text" height={40} width={100} />
      </div>
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-gray-50 p-4 border-b">
          <div className="flex space-x-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} variant="text" height={20} className="flex-1" />)}
          </div>
        </div>
        {[...Array(rows)].map((_, i) => <div key={i} className="p-4 border-b last:border-0">
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map(j => <Skeleton key={j} variant="text" height={20} className="flex-1" />)}
            </div>
          </div>)}
      </div>
    </div>;
}
