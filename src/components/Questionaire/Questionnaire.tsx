import { useState } from "react";
import { UserDetailsForm } from "./UserDetailsForm";
import { RiskAssessmentForm } from "./RiskAssessment";
import { FormStep, QuestionnaireData } from "@/types/questionnaire.types";
import { InvestmentDetailsForm } from "./InvestmentDetailsForm";
import { RecommendationDetails } from "./RecommendationDetails";

export const Questionnaire = () => {
  const [currentStep, setCurrentStep] = useState<FormStep>(FormStep.BasicInfo);
  const [questionnaireData, setQuestionnaireData] = useState<
    Partial<QuestionnaireData>
  >({});

  const updateQuestionnaireData = <K extends keyof QuestionnaireData>(
    key: K,
    value: QuestionnaireData[K]
  ) => {
    setQuestionnaireData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const getStepNumber = (step: FormStep): number => {
    const stepMap = {
      [FormStep.BasicInfo]: 1,
      [FormStep.RiskAssessment]: 2,
      [FormStep.InvestmentDetails]: 3,
      [FormStep.Recommendation]: 4,
    };
    return stepMap[step];
  };

  const totalSteps = 4;
  const currentStepNumber = getStepNumber(currentStep);

  const commonProps = {
    onStepChange: setCurrentStep,
    step: currentStepNumber,
    totalSteps,
  };

  switch (currentStep) {
    case FormStep.BasicInfo:
      return (
        <UserDetailsForm
          {...commonProps}
          data={questionnaireData.userDetails}
          onDataChange={(data) => updateQuestionnaireData("userDetails", data)}
        />
      );
    case FormStep.RiskAssessment:
      return (
        <RiskAssessmentForm
          {...commonProps}
          onDataChange={(data) => updateQuestionnaireData("risk", data)}
          data={questionnaireData.risk}
        />
      );
    case FormStep.InvestmentDetails:
      return (
        <InvestmentDetailsForm
          {...commonProps}
          data={questionnaireData.investmentDetails}
          onDataChange={(data) =>
            updateQuestionnaireData("investmentDetails", data)
          }
        />
      );
    case FormStep.Recommendation:
      return <RecommendationDetails {...commonProps} questionnaireData={questionnaireData} />;
    default:
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <p className="text-gray-600">Unknown step</p>
          </div>
        </div>
      );
  }
};
export { FormStep };
