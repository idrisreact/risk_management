import { ReactNode } from 'react';

interface FormContainerProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  step?: number;
  totalSteps?: number;
}

export const FormContainer = ({ 
  children, 
  title, 
  subtitle, 
  step, 
  totalSteps 
}: FormContainerProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border-0 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-8 text-white">
            {step && totalSteps && (
              <div className="mb-6">
                <div className="flex items-center justify-between text-slate-300 text-sm mb-3">
                  <span>Step {step} of {totalSteps}</span>
                  <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-400 to-emerald-500 h-2 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(step / totalSteps) * 100}%` }}
                    role="progressbar"
                    aria-valuenow={step}
                    aria-valuemin={1}
                    aria-valuemax={totalSteps}
                    aria-label={`Step ${step} of ${totalSteps} completed`}
                  />
                </div>
              </div>
            )}
            
            <h1 className="text-3xl font-bold mb-3">
              {title}
            </h1>
            {subtitle && (
              <p className="text-slate-300 text-lg">
                {subtitle}
              </p>
            )}
          </div>
          
          {/* Content Section */}
          <div className="p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};