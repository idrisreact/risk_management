import { ChangeEvent, FormEvent, useState } from "react";
import { FormStep } from "./Questionnaire";
import { QuestionnaireData } from "@/types/questionnaire.types";
import { FormContainer } from "@/components/ui/FormContainer";
import { Button } from "@/components/ui/Button";
import { RadioGroup, RadioItem } from "@/components/ui/RadioGroup";
import { RangeSlider } from "@/components/ui/RangeSlider";

type UserDetailsFormProps = {
  onStepChange: (step: FormStep) => void;
  onDataChange: (data: QuestionnaireData["userDetails"]) => void;
  data: QuestionnaireData["userDetails"] | undefined;
  step: number;
  totalSteps: number;
};

type InvestmentTimeLines = "1 year" | "1-3 years" | "3-10 years" | "10+ years";

const investmentTimeline: InvestmentTimeLines[] = [
  "1 year",
  "1-3 years",
  "3-10 years",
  "10+ years",
];

export const UserDetailsForm = ({
  onStepChange,
  onDataChange,
  data,
  step,
  totalSteps,
}: UserDetailsFormProps) => {
  const [userDetails, setUserDetails] = useState<
    QuestionnaireData["userDetails"]
  >(data ?? { age: 30, investmentTimeline: "" });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (userDetails.age < 18 || userDetails.age > 80) {
      newErrors.age = "age must be between 18 and 80";
    }
    if (userDetails.investmentTimeline === "") {
      newErrors.investmentTimeline = "Please select an investment timeline";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateForm();

    if (!validation) {
      return;
    }
    setIsSubmitting(true);
    onDataChange(userDetails);
    onStepChange(FormStep.RiskAssessment);
  };

  const onInvestmentChange = (investment: string) => {
    setUserDetails((prevValue) => ({
      ...prevValue,
      investmentTimeline: investment,
    }));
  };
  return (
    <FormContainer
      title="Personal Information"
      subtitle="Let's start with some basic information about you."
      step={step}
      totalSteps={totalSteps}
    >
      <form onSubmit={submitForm} className="space-y-8">
        <div className="space-y-6">
          <RangeSlider
            id="age"
            name="age"
            label="What is your age?"
            min={18}
            max={80}
            value={userDetails.age}
            valueLabel={`${userDetails.age} years old`}
            error={errors.age}
            required
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setUserDetails((prevValue) => ({
                ...prevValue,
                age: Number(e.target.value),
              }));
              if (errors.age) {
                setErrors((prev) => ({ ...prev, age: "" }));
              }
            }}
          />

          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-700">
              What is your investment timeline? *
            </label>
            
            <RadioGroup
              value={userDetails.investmentTimeline}
              onValueChange={(value) => {
                onInvestmentChange(value);
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  investmentTimeline: "",
                }));
              }}
              aria-label="Investment timeline"
            >
              {investmentTimeline.map((timeline) => (
                <RadioItem key={timeline} value={timeline}>
                  {timeline}
                </RadioItem>
              ))}
            </RadioGroup>
            
            {errors.investmentTimeline && (
              <p role="alert" className="text-sm text-red-600">
                {errors.investmentTimeline}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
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
