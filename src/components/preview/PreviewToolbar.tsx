import React from 'react';
import { Smartphone, Tablet, Monitor, RotateCcw, Share2, X, Eye } from 'lucide-react';
import { Button } from '../ui/Button';
import { Switch } from '../ui/Switch';
interface PreviewToolbarProps {
  device: 'mobile' | 'tablet' | 'desktop';
  onDeviceChange: (device: 'mobile' | 'tablet' | 'desktop') => void;
  onExit: () => void;
  testMode: boolean;
  onTestModeChange: (enabled: boolean) => void;
}
export function PreviewToolbar({
  device,
  onDeviceChange,
  onExit,
  testMode,
  onTestModeChange
}: PreviewToolbarProps) {
  return <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 shadow-sm z-10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
          <button onClick={() => onDeviceChange('desktop')} className={`p-2 rounded-md transition-all ${device === 'desktop' ? 'bg-white shadow text-[#00a368]' : 'text-gray-500 hover:text-gray-900'}`} title="Desktop view">
            <Monitor className="h-5 w-5" />
          </button>
          <button onClick={() => onDeviceChange('tablet')} className={`p-2 rounded-md transition-all ${device === 'tablet' ? 'bg-white shadow text-[#00a368]' : 'text-gray-500 hover:text-gray-900'}`} title="Tablet view">
            <Tablet className="h-5 w-5" />
          </button>
          <button onClick={() => onDeviceChange('mobile')} className={`p-2 rounded-md transition-all ${device === 'mobile' ? 'bg-white shadow text-[#00a368]' : 'text-gray-500 hover:text-gray-900'}`} title="Mobile view">
            <Smartphone className="h-5 w-5" />
          </button>
        </div>

        <div className="h-6 w-px bg-gray-300 mx-2"></div>

        <div className="flex items-center gap-2">
          <Switch checked={testMode} onCheckedChange={onTestModeChange} />
          <span className="text-sm font-medium text-gray-700">Test Mode</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Restart
        </Button>

        <Button variant="outline" size="sm">
          <Share2 className="h-4 w-4 mr-2" />
          Share Preview
        </Button>

        <Button onClick={onExit} className="bg-gray-900 hover:bg-gray-800">
          Exit Preview
        </Button>
      </div>
    </div>;
}
