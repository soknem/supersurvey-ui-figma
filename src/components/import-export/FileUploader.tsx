import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  acceptedFormats: string[];
}
export function FileUploader({
  onFileSelect,
  acceptedFormats
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };
  const handleFile = (file: File) => {
    setSelectedFile(file);
    onFileSelect(file);
  };
  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  return <div className="w-full">
      {!selectedFile ? <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${isDragging ? 'border-[#00a368] bg-[#00a368]/5' : 'border-gray-300 hover:border-gray-400'}`} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
          <div className="flex flex-col items-center justify-center">
            <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Upload className="h-6 w-6 text-gray-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              Upload your file
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Drag and drop or click to browse
            </p>
            <input type="file" ref={fileInputRef} className="hidden" accept={acceptedFormats.join(',')} onChange={e => e.target.files && handleFile(e.target.files[0])} />
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              Select File
            </Button>
            <p className="text-xs text-gray-400 mt-4">
              Supported formats: {acceptedFormats.join(', ')}
            </p>
          </div>
        </div> : <div className="border rounded-lg p-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded bg-[#00a368]/10 flex items-center justify-center mr-3">
              <FileText className="h-5 w-5 text-[#00a368]" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {selectedFile.name}
              </p>
              <p className="text-xs text-gray-500">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>
          <button onClick={clearFile} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>}
    </div>;
}
