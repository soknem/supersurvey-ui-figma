import React from 'react';
import { Smartphone, Tablet, Monitor } from 'lucide-react';
interface DeviceFrameProps {
  device: 'mobile' | 'tablet' | 'desktop';
  children: React.ReactNode;
}
export function DeviceFrame({
  device,
  children
}: DeviceFrameProps) {
  const frameStyles = {
    mobile: {
      width: '375px',
      height: '667px',
      padding: '12px',
      borderWidth: '12px',
      borderRadius: '32px',
      topBar: true,
      bottomBar: true
    },
    tablet: {
      width: '768px',
      height: '1024px',
      padding: '12px',
      borderWidth: '12px',
      borderRadius: '24px',
      topBar: true,
      bottomBar: false
    },
    desktop: {
      width: '100%',
      height: '100%',
      padding: '0',
      borderWidth: '0',
      borderRadius: '0',
      topBar: false,
      bottomBar: false
    }
  };
  const style = frameStyles[device];
  if (device === 'desktop') {
    return <div className="w-full h-full bg-gray-50 overflow-y-auto">{children}</div>;
  }
  return <div className="flex items-center justify-center min-h-full py-8 bg-gray-100">
      <div className="relative bg-white shadow-2xl border-gray-800 transition-all duration-300 ease-in-out" style={{
      width: style.width,
      height: style.height,
      borderWidth: style.borderWidth,
      borderRadius: style.borderRadius
    }}>
        {/* Device Notch/Camera */}
        {style.topBar && <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-gray-800 rounded-b-xl z-20"></div>}

        {/* Screen Content */}
        <div className="w-full h-full overflow-hidden bg-white relative rounded-lg">
          <div className="w-full h-full overflow-y-auto scrollbar-hide">
            {children}
          </div>
        </div>

        {/* Home Indicator */}
        {style.bottomBar && <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full"></div>}

        {/* Side Buttons */}
        <div className="absolute top-20 -right-4 w-1 h-10 bg-gray-700 rounded-r-md"></div>
        <div className="absolute top-32 -left-4 w-1 h-16 bg-gray-700 rounded-l-md"></div>
      </div>
    </div>;
}
