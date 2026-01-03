"use client"
import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Checkbox } from '../ui/Checkbox';
import { Select } from '../ui/Select';
import { FileJson, FileText, FileSpreadsheet, Download } from 'lucide-react';
export function ExportOptions() {
  const [format, setFormat] = useState('json');
  const [options, setOptions] = useState({
    logic: true,
    responses: false,
    analytics: false
  });
  return <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-6">
        Export Configuration
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button className={`p-4 border rounded-lg flex flex-col items-center text-center transition-all ${format === 'json' ? 'border-[#00a368] bg-[#00a368]/5 ring-1 ring-[#00a368]' : 'hover:border-gray-400'}`} onClick={() => setFormat('json')}>
          <FileJson className={`h-8 w-8 mb-3 ${format === 'json' ? 'text-[#00a368]' : 'text-gray-400'}`} />
          <span className="font-medium text-sm">JSON Structure</span>
          <span className="text-xs text-gray-500 mt-1">
            Full survey definition
          </span>
        </button>

        <button className={`p-4 border rounded-lg flex flex-col items-center text-center transition-all ${format === 'csv' ? 'border-[#00a368] bg-[#00a368]/5 ring-1 ring-[#00a368]' : 'hover:border-gray-400'}`} onClick={() => setFormat('csv')}>
          <FileText className={`h-8 w-8 mb-3 ${format === 'csv' ? 'text-[#00a368]' : 'text-gray-400'}`} />
          <span className="font-medium text-sm">CSV Questions</span>
          <span className="text-xs text-gray-500 mt-1">
            List of questions only
          </span>
        </button>

        <button className={`p-4 border rounded-lg flex flex-col items-center text-center transition-all ${format === 'pdf' ? 'border-[#00a368] bg-[#00a368]/5 ring-1 ring-[#00a368]' : 'hover:border-gray-400'}`} onClick={() => setFormat('pdf')}>
          <FileText className={`h-8 w-8 mb-3 ${format === 'pdf' ? 'text-[#00a368]' : 'text-gray-400'}`} />
          <span className="font-medium text-sm">PDF Document</span>
          <span className="text-xs text-gray-500 mt-1">Printable format</span>
        </button>
      </div>

      <div className="space-y-4 mb-8">
        <h4 className="text-sm font-medium text-gray-900">Include Data</h4>
        <div className="space-y-2">
          <Checkbox label="Include Logic Rules & Branching" checked={options.logic} onChange={c => setOptions({
          ...options,
          logic: c
        })} />
          <Checkbox label="Include Response Data (if available)" checked={options.responses} onChange={c => setOptions({
          ...options,
          responses: c
        })} />
          <Checkbox label="Include Analytics Summary" checked={options.analytics} onChange={c => setOptions({
          ...options,
          analytics: c
        })} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="primary" className="w-full sm:w-auto">
          <Download className="h-4 w-4 mr-2" />
          Export Survey
        </Button>
      </div>
    </div>;
}
