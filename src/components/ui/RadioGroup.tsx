import { ReactNode, createContext, useContext, useId } from 'react';
import { cn } from '@/lib/utils';

interface RadioGroupContextValue {
  name: string;
  value?: string;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | undefined>(undefined);

interface RadioGroupProps {
  value?: string;
  onValueChange: (value: string) => void;
  name?: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export const RadioGroup = ({ 
  value, 
  onValueChange, 
  name, 
  children, 
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props 
}: RadioGroupProps) => {
  const generatedName = useId();
  const radioGroupName = name || generatedName;

  return (
    <RadioGroupContext.Provider 
      value={{ 
        name: radioGroupName, 
        value, 
        onChange: onValueChange 
      }}
    >
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={cn('space-y-2', className)}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};

interface RadioItemProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export const RadioItem = ({ 
  value, 
  children, 
  disabled = false, 
  className 
}: RadioItemProps) => {
  const context = useContext(RadioGroupContext);
  
  if (!context) {
    throw new Error('RadioItem must be used within a RadioGroup');
  }

  const { name, value: groupValue, onChange } = context;
  const isChecked = groupValue === value;
  const id = `${name}-${value}`;

  return (
    <div className={cn(
      'relative bg-white border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:shadow-md',
      isChecked ? 'border-emerald-500 bg-emerald-50 shadow-lg' : 'border-slate-200 hover:border-slate-300',
      disabled && 'opacity-50 cursor-not-allowed',
      className
    )}>
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        onChange={() => onChange(value)}
        disabled={disabled}
        className="absolute top-4 right-4 h-5 w-5 text-emerald-600 border-slate-300 focus:ring-emerald-500 focus:ring-offset-0 focus:ring-2"
      />
      <label
        htmlFor={id}
        className={cn(
          'text-base font-medium cursor-pointer select-none block pr-8',
          disabled ? 'text-slate-400 cursor-not-allowed' : 'text-slate-800'
        )}
      >
        {children}
      </label>
    </div>
  );
};