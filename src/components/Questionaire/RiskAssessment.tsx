import { FormEvent, useEffect, useRef, useState } from "react";
import { FormStep } from "./Questionnaire";
import { QuestionnaireData } from "@/types/questionnaire.types";
import { FormContainer } from "@/components/ui/FormContainer";
import { Button } from "@/components/ui/Button";
import { RadioGroup, RadioItem } from "@/components/ui/RadioGroup";

type RiskAssessmentFormProps = {
  onStepChange: (step: FormStep) => void;
  onDataChange: (data: QuestionnaireData["risk"]) => void;
  data: QuestionnaireData["risk"] | undefined;
  step: number;
  totalSteps: number;
};

const RISK_OPTIONS: { value: QuestionnaireData["risk"]; label: string }[] = [
  { value: "very-conservative", label: "I want to preserve my money" },
  { value: "conservative", label: "I prefer steady, predictable returns" },
  { value: "moderate", label: "I'm comfortable with some ups and downs" },
  { value: "aggressive", label: "I want higher returns, accepting volatility" },
  {
    value: "very-aggressive",
    label: "I'm willing to take big risks for big rewards",
  },
];

export const RiskAssessmentForm = ({
  onStepChange,
  onDataChange,
  data,
  step,
  totalSteps,
}: RiskAssessmentFormProps) => {
  const [investmentRisk, setInvestmentRisk] = useState<
    QuestionnaireData["risk"] | undefined
  >(data);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const submitHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!investmentRisk) {
      setError("Pick type of investment risk");
      return;
    }
    setIsSubmitting(true);
    onDataChange(investmentRisk);

    timeoutRef.current = setTimeout(() => {
      setIsSubmitting(false);
      onStepChange(FormStep.InvestmentDetails);
    }, 100);
  };

  return (
    <FormContainer
      title="Risk Assessment"
      subtitle="Help us understand your investment risk tolerance."
      step={step}
      totalSteps={totalSteps}
    >
      <form onSubmit={submitHandler} className="space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700">
            What's your investment risk tolerance? *
          </label>
          
          <RadioGroup
            value={investmentRisk}
            onValueChange={(value) => {
              setInvestmentRisk(value as QuestionnaireData["risk"]);
              setError("");
            }}
            aria-label="Investment risk tolerance"
            className="space-y-3"
          >
            {RISK_OPTIONS.map((risk) => (
              <div
                key={risk.value}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
              >
                <RadioItem value={risk.value} className="items-start">
                  <div className="ml-1">
                    <div className="font-medium text-gray-900">
                      {risk.label}
                    </div>
                  </div>
                </RadioItem>
              </div>
            ))}
          </RadioGroup>
          
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            type="button"
            data-testid="back-button"
            onClick={() => onStepChange(FormStep.BasicInfo)}
          >
            Go Back
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="min-w-[120px]"
          >
            {isSubmitting ? "Processing..." : "Next Step"}
          </Button>
        </div>
      </form>
    </FormContainer>
  );
};
