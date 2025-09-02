import { FormContainer } from "@/components/ui/FormContainer";
import { Button } from "@/components/ui/Button";
import { PortfolioGrowthChart } from "@/components/charts/PortfolioGrowthChart";
import { AssetAllocationChart } from "@/components/charts/AssetAllocationChart";
import { RiskReturnChart } from "@/components/charts/RiskReturnChart";
import { generatePortfolioRecommendation } from "@/lib/portfolioEngine";
import { QuestionnaireData } from "@/types/questionnaire.types";

interface RecommendationDetailsProps {
  step: number;
  totalSteps: number;
  questionnaireData?: Partial<QuestionnaireData>;
}


export const RecommendationDetails = ({ 
  step, 
  totalSteps,
  questionnaireData 
}: RecommendationDetailsProps) => {
  const handleStartOver = () => {
    window.location.reload();
  };

  if (!questionnaireData?.risk) {
    return (
      <FormContainer
        title="Error"
        subtitle="Unable to generate recommendations"
        step={step}
        totalSteps={totalSteps}
      >
        <div className="text-center space-y-4">
          <p className="text-red-600">Missing required data to generate portfolio recommendations.</p>
          <Button onClick={handleStartOver}>Start Over</Button>
        </div>
      </FormContainer>
    );
  }

  const portfolio = generatePortfolioRecommendation(questionnaireData);
  const initialInvestment = questionnaireData.investmentDetails?.initialInvestment || 1000;
  const monthlyContribution = questionnaireData.investmentDetails?.monthlyInvestment || 0;
  
  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(value);


  return (
    <FormContainer
      title="Your Personalized Investment Portfolio"
      subtitle={`Recommended ${portfolio.name} - ${portfolio.riskLevel} Risk Level`}
      step={step}
      totalSteps={totalSteps}
    >
      <div className="space-y-8">
        {/* Portfolio Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200 text-center">
            <div className="text-3xl font-bold text-emerald-700 mb-1">
              {portfolio.totalExpectedReturn.toFixed(1)}%
            </div>
            <div className="text-sm text-emerald-600 font-medium">Expected Annual Return</div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200 text-center">
            <div className="text-3xl font-bold text-amber-700 mb-1">
              {portfolio.totalVolatility.toFixed(1)}%
            </div>
            <div className="text-sm text-amber-600 font-medium">Portfolio Risk</div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 text-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">
              {formatCurrency(portfolio.monthlyGrowth)}
            </div>
            <div className="text-sm text-blue-600 font-medium">Estimated Monthly Growth</div>
          </div>
        </div>

        {/* Main Chart - Portfolio Growth */}
        <PortfolioGrowthChart 
          portfolio={portfolio}
          initialInvestment={initialInvestment}
          monthlyContribution={monthlyContribution}
        />

        {/* Secondary Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Asset Allocation Chart */}
          <AssetAllocationChart assets={portfolio.assets} />
          
          {/* Risk vs Return Analysis */}
          <RiskReturnChart 
            assets={portfolio.assets}
            portfolioReturn={portfolio.totalExpectedReturn}
            portfolioVolatility={portfolio.totalVolatility}
          />
        </div>

        {/* Investment Details */}
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-800 mb-2">Important Information</h4>
              <div className="text-sm text-yellow-700 space-y-2">
                <p>• Past performance is not indicative of future results</p>
                <p>• All investments carry risk and you may get back less than invested</p>
                <p>• Projections are estimates based on historical data and market assumptions</p>
                <p>• Consider seeking independent financial advice before investing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="min-w-[180px]">
            Speak to an Advisor
          </Button>
          <Button 
            variant="outline" 
            onClick={handleStartOver}
            className="min-w-[160px]"
          >
            Start New Questionnaire
          </Button>
        </div>

        {/* Goal-specific advice */}
        {questionnaireData.investmentDetails?.goal && (
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-2">
              Advice for {questionnaireData.investmentDetails.goal}
            </h4>
            <p className="text-sm text-green-700">
              {questionnaireData.investmentDetails.goal === 'Retirement' && 
                'Consider maximizing pension contributions and ISA allowances for tax-efficient growth over the long term.'}
              {questionnaireData.investmentDetails.goal === 'House Deposit' && 
                'With a shorter timeline, your portfolio emphasizes capital preservation while still targeting growth.'}
              {questionnaireData.investmentDetails.goal === 'Emergency Fund' && 
                'Your portfolio prioritizes liquidity and capital preservation, perfect for emergency situations.'}
              {questionnaireData.investmentDetails.goal === 'General Growth' && 
                'A balanced approach designed to grow your wealth over time while managing risk appropriately.'}
            </p>
          </div>
        )}
      </div>
    </FormContainer>
  );
};
