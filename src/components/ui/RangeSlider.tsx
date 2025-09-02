import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface RangeSliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
  showValue?: boolean;
  valueLabel?: string;
}

const RangeSlider = forwardRef<HTMLInputElement, RangeSliderProps>(
  ({ className, error, label, helperText, showValue = true, valueLabel, id, ...props }, ref) => {
    const inputId = id || `range-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;
    
    return (
      <div className="space-y-3">
        {label && (
          <label
            htmlFor={inputId}
            className="text-base font-semibold text-slate-800 mb-2"
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="space-y-3">
          <input
            type="range"
            className={cn(
              'w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200',
              '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-emerald-500 [&::-webkit-slider-thumb]:to-emerald-600 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:hover:shadow-xl [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-200',
              '[&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-gradient-to-r [&::-moz-range-thumb]:from-emerald-500 [&::-moz-range-thumb]:to-emerald-600 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-lg',
              error && 'focus:ring-red-500',
              className
            )}
            ref={ref}
            id={inputId}
            aria-describedby={cn(errorId, helperTextId)}
            aria-invalid={!!error}
            aria-valuetext={valueLabel || (showValue && props.value ? `${props.value}` : undefined)}
            {...props}
          />
          
          {showValue && props.value !== undefined && (
            <div className="flex justify-between items-center text-sm mt-4">
              <span className="text-slate-500 font-medium">{props.min}</span>
              <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 px-4 py-2 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-700 text-lg">
                  {valueLabel || props.value}
                </span>
              </div>
              <span className="text-slate-500 font-medium">{props.max}</span>
            </div>
          )}
        </div>
        
        {helperText && !error && (
          <p id={helperTextId} className="text-sm text-gray-600">
            {helperText}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

RangeSlider.displayName = 'RangeSlider';

export { RangeSlider };