import React from 'react';
import { Activity, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
export function TestResponsePanel() {
  return <div className="h-full flex flex-col bg-white border-l border-gray-200 w-80">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#00a368]" />
          Test Session Data
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Session Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Session Info
          </h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-gray-500">Duration:</div>
            <div className="font-mono text-gray-900">00:42</div>
            <div className="text-gray-500">Device:</div>
            <div className="text-gray-900">Mobile</div>
            <div className="text-gray-500">Progress:</div>
            <div className="text-gray-900">30%</div>
          </div>
        </div>

        {/* Logic Trace */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Logic Trace
          </h4>
          <div className="space-y-2 relative pl-4 border-l-2 border-gray-200">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></div>
              <p className="text-sm text-gray-900">Started Survey</p>
              <p className="text-xs text-gray-500">10:42:05 AM</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></div>
              <p className="text-sm text-gray-900">Viewed Page 1</p>
              <p className="text-xs text-gray-500">10:42:05 AM</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-blue-500 border-2 border-white"></div>
              <p className="text-sm text-gray-900">Answered Q1</p>
              <div className="mt-1 p-2 bg-gray-50 rounded text-xs font-mono border">
                value: "Satisfied"
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-purple-500 border-2 border-white"></div>
              <p className="text-sm font-medium text-purple-700">
                Logic Triggered
              </p>
              <p className="text-xs text-gray-500">Rule #1: Show Q2</p>
            </div>
          </div>
        </div>

        {/* Validation Status */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Validation
          </h4>
          <Card className="p-3 bg-green-50 border-green-100">
            <div className="flex items-center gap-2 text-green-700 text-sm">
              <CheckCircle className="h-4 w-4" />
              <span>All validations passed</span>
            </div>
          </Card>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <button className="w-full py-2 px-4 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
          Reset Session
        </button>
      </div>
    </div>;
}
