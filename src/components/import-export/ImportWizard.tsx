"use client"
import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { FileUploader } from './FileUploader';
import { CheckCircle, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';
export function ImportWizard() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);
  const handleImport = () => {
    setIsImporting(true);
    setTimeout(() => {
      setIsImporting(false);
      setStep(4); // Success step
    }, 2000);
  };
  return <div className="max-w-3xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-0.5 bg-gray-200 -z-10"></div>
          {[1, 2, 3, 4].map(s => <div key={s} className={`flex flex-col items-center bg-white px-2`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mb-2 ${step >= s ? 'bg-[#00a368] text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s}
              </div>
              <span className="text-xs text-gray-500">
                {s === 1 ? 'Upload' : s === 2 ? 'Map' : s === 3 ? 'Review' : 'Done'}
              </span>
            </div>)}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-sm border p-8 min-h-[400px] flex flex-col">
        {step === 1 && <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Select Source File
            </h2>
            <p className="text-gray-500 mb-6">
              Upload a survey file from another platform. We support JSON, CSV,
              and specific exports from Google Forms and Typeform.
            </p>
            <FileUploader onFileSelect={f => setFile(f)} acceptedFormats={['.json', '.csv', '.xlsx']} />
          </div>}

        {step === 2 && <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Map Questions
            </h2>
            <p className="text-gray-500 mb-6">
              We've detected 12 questions. Please review the mapping below.
            </p>
            <div className="space-y-4 border rounded-lg p-4 bg-gray-50 max-h-64 overflow-y-auto">
              {[1, 2, 3].map(i => <div key={i} className="flex items-center justify-between bg-white p-3 rounded border">
                  <div className="flex items-center">
                    <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs mr-3">
                      {i}
                    </span>
                    <span className="font-medium text-sm">
                      Question {i} Title...
                    </span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    Mapped: Single Choice
                  </span>
                </div>)}
              <div className="text-center text-sm text-gray-500 pt-2">
                + 9 more questions
              </div>
            </div>
          </div>}

        {step === 3 && <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Review Import
            </h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start">
              <AlertTriangle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-blue-900">
                  Ready to import
                </h4>
                <p className="text-sm text-blue-700 mt-1">
                  We will create a new survey titled "Imported Survey 2023".
                  Logic rules may need to be re-verified after import.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded border">
                <span className="block text-xs text-gray-500">
                  Total Questions
                </span>
                <span className="text-2xl font-bold text-gray-900">12</span>
              </div>
              <div className="p-4 bg-gray-50 rounded border">
                <span className="block text-xs text-gray-500">
                  Estimated Time
                </span>
                <span className="text-2xl font-bold text-gray-900">~2 min</span>
              </div>
            </div>
          </div>}

        {step === 4 && <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Import Successful!
            </h2>
            <p className="text-gray-500 mb-8">
              Your survey has been created and is saved as a draft.
            </p>
            <Button variant="primary" onClick={() => window.location.href = '/surveys'}>
              Go to Survey
            </Button>
          </div>}

        {/* Navigation Buttons */}
        {step < 4 && <div className="flex justify-between pt-6 border-t mt-6">
            <Button variant="outline" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button variant="primary" onClick={step === 3 ? handleImport : handleNext} disabled={step === 1 && !file} isLoading={isImporting}>
              {step === 3 ? 'Start Import' : 'Next'}
              {step !== 3 && <ArrowRight className="h-4 w-4 ml-2" />}
            </Button>
          </div>}
      </div>
    </div>;
}
