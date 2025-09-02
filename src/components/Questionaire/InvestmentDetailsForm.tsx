import {
  FormStep,
  InvestmentGoalType,
  QuestionnaireData,
} from "@/types/questionnaire.types";
import { ChangeEvent, FormEvent, useState } from "react";
import { FormContainer } from "@/components/ui/FormContainer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

type InvestmentDetailsFormType = {
  data: QuestionnaireData["investmentDetails"] | undefined;
  onStepChange: (step: FormStep) => void;
  onDataChange: (data: QuestionnaireData["investmentDetails"]) => void;
  step: number;
  totalSteps: number;
};

const investmentGoal: { value: InvestmentGoalType; label: string }[] = [
  { value: "Emergency Fund", label: "Emergency Fund" },
  { value: "General Growth", label: "General Growth" },
  { value: "House Deposit", label: "House Deposit" },
  { value: "Retirement", label: "Retirement" },
];

export const InvestmentDetailsForm = ({
  data,
  onStepChange,
  onDataChange,
  step,
  totalSteps,
}: InvestmentDetailsFormType) => {
  const [investmentDetails, setInvestmentDetails] = useState<
    QuestionnaireData["investmentDetails"]
  >(
    data ?? {
      initialInvestment: 1000,
      monthlyInvestment: 0,
      goal: undefined,
    }
  );

  const [errors, setErrors] = useState({
    initialInvestment: "",
    monthlyInvestment: "",
    goal: "",
  });

  const validation = (): boolean => {
    if (!investmentDetails.goal) {
      setErrors((prev) => ({
        ...prev,
        goal: "please select an option",
      }));
      return false;
    }
    if (errors.monthlyInvestment || investmentDetails.monthlyInvestment === 0) {
      setErrors((prev) => ({
        ...prev,
        monthlyInvestment: "please enter a value",
      }));
      return false;
    }

    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValidated = validation();

    if (!isValidated) return;
    onDataChange(investmentDetails);
    onStepChange(FormStep.Recommendation);
  };

  const handleInputValues = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.name === "initialInvestment") {
      setInvestmentDetails((prevValue) => {
        const value =
          event.target.value === "" ? 0 : Number(event.target.value);

        if (value !== 0 && (value < 1000 || value > 500000)) {
          setErrors((prev) => ({
            ...prev,
            initialInvestment: "Please enter value between £1000 & £500,000",
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            initialInvestment: "",
          }));
        }
        return {
          ...prevValue,
          [event.target.name]: value,
        };
      });
    } else {
      setInvestmentDetails((prevValue) => {
        const value =
          event.target.value === "" ? 0 : Number(event.target.value);

        if (value !== 0 && value > 5000) {
          setErrors((prev) => ({
            ...prev,
            monthlyInvestment: "please enter value less than £5000",
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            monthlyInvestment: "",
          }));
        }
        return { ...prevValue, monthlyInvestment: value };
      });
    }
  };

  const handleDropdownChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value, name } = event.target;
    setInvestmentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors.goal) {
      setErrors((prev) => ({
        ...prev,
        goal: "",
      }));
    }
  };

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(value);

  return (
    <FormContainer
      title="Investment Details"
      subtitle="Tell us about your investment preferences and goals."
      step={step}
      totalSteps={totalSteps}
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Input Form */}
          <div className="space-y-6 bg-slate-50 p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Enter details to preview</h3>
            
            <div className="relative">
              <label className="text-base font-semibold text-slate-800 mb-2 block">
                Starting amount *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-lg z-10">
                  £
                </span>
                <Input
                  type="number"
                  id="investment"
                  value={investmentDetails.initialInvestment || ""}
                  onChange={handleInputValues}
                  name="initialInvestment"
                  error={errors.initialInvestment}
                  className="pl-8 text-lg font-semibold"
                  placeholder="500"
                />
              </div>
              {errors.initialInvestment && (
                <p className="text-sm text-red-600 mt-1">{errors.initialInvestment}</p>
              )}
            </div>

            <div className="relative">
              <label className="text-base font-semibold text-slate-800 mb-2 block">
                Monthly contributions *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-lg z-10">
                  £
                </span>
                <Input
                  type="number"
                  id="monthlyInvestment"
                  value={investmentDetails.monthlyInvestment || ""}
                  onChange={handleInputValues}
                  name="monthlyInvestment"
                  error={errors.monthlyInvestment}
                  className="pl-8 text-lg font-semibold"
                  placeholder="500"
                />
              </div>
              {errors.monthlyInvestment && (
                <p className="text-sm text-red-600 mt-1">{errors.monthlyInvestment}</p>
              )}
            </div>

            <div>
              <label className="text-base font-semibold text-slate-800 mb-2 block">
                Investment goal *
              </label>
              <Select
                name="goal"
                id="goal"
                value={investmentDetails.goal || ""}
                onChange={handleDropdownChange}
                error={errors.goal}
                placeholder="Select a goal"
                className="text-lg font-semibold"
              >
                {investmentGoal.map((goal) => (
                  <option key={goal.value} value={goal.value}>
                    {goal.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-2xl border border-emerald-200">
              <h3 className="text-xl font-bold text-emerald-800 mb-4">Investment Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700 font-medium">Initial Investment:</span>
                  <span className="text-emerald-800 font-bold text-lg">
                    {formatCurrency(investmentDetails.initialInvestment || 0)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700 font-medium">Monthly Contribution:</span>
                  <span className="text-emerald-800 font-bold text-lg">
                    {formatCurrency(investmentDetails.monthlyInvestment || 0)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700 font-medium">Investment Goal:</span>
                  <span className="text-emerald-800 font-bold">
                    {investmentDetails.goal || 'Not selected'}
                  </span>
                </div>
                
                <div className="border-t border-emerald-300 pt-3 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-700 font-medium">Annual Total:</span>
                    <span className="text-emerald-800 font-bold text-xl">
                      {formatCurrency((investmentDetails.initialInvestment || 0) + (investmentDetails.monthlyInvestment || 0) * 12)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2">💡 Investment Tips</h4>
              <div className="text-sm text-blue-700 space-y-2">
                <p>• Regular contributions help smooth market volatility</p>
                <p>• Consider your ISA allowance (£20,000 per year)</p>
                <p>• Investments should align with your timeline and goals</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <Button
            variant="outline"
            type="button"
            onClick={() => onStepChange(FormStep.RiskAssessment)}
          >
            Go Back
          </Button>
          <Button
            type="submit"
            className="min-w-[200px]"
          >
            Get My Recommendation
          </Button>
        </div>
      </form>
    </FormContainer>
  );
};
