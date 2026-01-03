"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PreviewToolbar } from '@/components/preview/PreviewToolbar';
import { DeviceFrame } from '@/components/preview/DeviceFrame';
import { TestResponsePanel } from '@/components/preview/TestResponsePanel';
import { SurveyHeader } from '@/components/survey-response/SurveyHeader';
import { QuestionRenderer } from '@/components/survey-response/QuestionRenderer';
import { NavigationButtons } from '@/components/survey-response/NavigationButtons';
export default function SurveyPreviewPage({
  params
}: {
  params: {
    id: string;
  };
}) {
  const router = useRouter();
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [testMode, setTestMode] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // Mock survey data
  const survey = {
    title: 'Customer Satisfaction Survey',
    description: 'Please help us improve our services by answering a few questions.',
    questions: [{
      id: 'q1',
      type: 'rating',
      text: 'How would you rate your overall experience?',
      required: true,
      order: 1,
      maxRating: 5,
      symbol: 'star'
    }, {
      id: 'q2',
      type: 'single_choice',
      text: 'Which department did you interact with?',
      required: true,
      order: 2,
      options: [{
        id: 'o1',
        text: 'Sales'
      }, {
        id: 'o2',
        text: 'Support'
      }, {
        id: 'o3',
        text: 'Billing'
      }, {
        id: 'o4',
        text: 'Other'
      }]
    }, {
      id: 'q3',
      type: 'text',
      text: 'Do you have any additional feedback?',
      required: false,
      order: 3,
      inputType: 'long'
    }]
  };
  const handleNext = () => {
    if (currentQuestionIndex < survey.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  const currentQuestion = survey.questions[currentQuestionIndex];
  const progress = (currentQuestionIndex + 1) / survey.questions.length * 100;
  return <div className="flex flex-col h-screen bg-gray-100 overflow-hidden">
      <PreviewToolbar device={device} onDeviceChange={setDevice} onExit={() => router.back()} testMode={testMode} onTestModeChange={setTestMode} />

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-hidden relative">
          <DeviceFrame device={device}>
            <div className="min-h-full bg-white pb-20">
              <SurveyHeader title={survey.title} description={survey.description} progress={progress} currentStep={currentQuestionIndex + 1} totalSteps={survey.questions.length} />

              <div className="max-w-2xl mx-auto px-4 py-8">
                <div className="mb-8">
                  <QuestionRenderer question={currentQuestion} value={null} onChange={() => {}} />
                </div>

                <NavigationButtons onNext={handleNext} onBack={handleBack} isFirst={currentQuestionIndex === 0} isLast={currentQuestionIndex === survey.questions.length - 1} canNext={true} />
              </div>
            </div>
          </DeviceFrame>
        </div>

        {testMode && <div className="w-80 border-l border-gray-200 bg-white shadow-xl z-20">
            <TestResponsePanel />
          </div>}
      </div>
    </div>;
}
