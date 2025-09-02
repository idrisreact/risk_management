import { QuestionnaireData, InvestmentGoalType } from "@/types/questionnaire.types";

export interface AssetClass {
  name: string;
  code: string;
  allocation: number;
  expectedReturn: number; // Annual return %
  volatility: number; // Annual volatility %
  description: string;
}

export interface Portfolio {
  name: string;
  riskLevel: string;
  totalExpectedReturn: number;
  totalVolatility: number;
  assets: AssetClass[];
  projectedValue: {
    oneYear: number;
    fiveYear: number;
    tenYear: number;
  };
  monthlyGrowth: number;
}

// Asset class data with historical performance assumptions
const ASSET_CLASSES = {
  ukEquities: {
    name: "UK Equities (FTSE All-Share)",
    code: "UK_EQ",
    expectedReturn: 7.2,
    volatility: 16.5,
    description: "Diversified UK stock market exposure"
  },
  developedEquities: {
    name: "Developed World Equities (MSCI World)",
    code: "DEV_EQ", 
    expectedReturn: 8.1,
    volatility: 15.8,
    description: "Global developed market exposure"
  },
  emergingEquities: {
    name: "Emerging Markets Equities",
    code: "EM_EQ",
    expectedReturn: 9.3,
    volatility: 22.1,
    description: "Higher growth emerging market exposure"
  },
  ukBonds: {
    name: "UK Bonds (Government & Corporate)",
    code: "UK_BOND",
    expectedReturn: 3.8,
    volatility: 6.2,
    description: "UK government and corporate bonds"
  },
  globalBonds: {
    name: "Global Bonds",
    code: "GL_BOND", 
    expectedReturn: 4.2,
    volatility: 7.1,
    description: "Diversified global bond exposure"
  },
  property: {
    name: "Property/REITs",
    code: "REIT",
    expectedReturn: 6.4,
    volatility: 14.2,
    description: "Real estate investment trusts"
  },
  cash: {
    name: "Cash",
    code: "CASH",
    expectedReturn: 2.1,
    volatility: 0.5,
    description: "Cash and cash equivalents"
  }
};

// Risk-based portfolio allocations
const PORTFOLIO_ALLOCATIONS = {
  "very-conservative": {
    name: "Capital Preservation Portfolio",
    riskLevel: "Very Conservative",
    allocations: {
      ukBonds: 40,
      globalBonds: 25,
      cash: 20,
      ukEquities: 10,
      property: 5,
      developedEquities: 0,
      emergingEquities: 0
    }
  },
  "conservative": {
    name: "Income Focused Portfolio", 
    riskLevel: "Conservative",
    allocations: {
      ukBonds: 35,
      globalBonds: 20,
      ukEquities: 20,
      property: 10,
      developedEquities: 10,
      cash: 5,
      emergingEquities: 0
    }
  },
  "moderate": {
    name: "Balanced Growth Portfolio",
    riskLevel: "Moderate", 
    allocations: {
      ukEquities: 30,
      developedEquities: 25,
      ukBonds: 20,
      globalBonds: 10,
      property: 10,
      emergingEquities: 3,
      cash: 2
    }
  },
  "aggressive": {
    name: "Growth Portfolio",
    riskLevel: "Aggressive",
    allocations: {
      developedEquities: 40,
      ukEquities: 25,
      emergingEquities: 15,
      property: 10,
      globalBonds: 5,
      ukBonds: 3,
      cash: 2
    }
  },
  "very-aggressive": {
    name: "High Growth Portfolio", 
    riskLevel: "Very Aggressive",
    allocations: {
      developedEquities: 45,
      emergingEquities: 25,
      ukEquities: 20,
      property: 8,
      globalBonds: 2,
      ukBonds: 0,
      cash: 0
    }
  }
};

// Goal-based adjustments to base allocations
const GOAL_ADJUSTMENTS = {
  "Emergency Fund": {
    cashBoost: 15,
    bondsBoost: 10,
    equitiesReduction: 25
  },
  "House Deposit": {
    cashBoost: 10,
    bondsBoost: 15,
    equitiesReduction: 25
  },
  "Retirement": {
    developedEquitiesBoost: 5,
    emergingEquitiesBoost: 3,
    propertyBoost: 2
  },
  "General Growth": {
    // No specific adjustments - use base allocation
  }
};

// Timeline adjustments
const TIMELINE_ADJUSTMENTS = {
  "1 year": {
    cashBoost: 20,
    bondsBoost: 15,
    equitiesReduction: 35
  },
  "1-3 years": {
    cashBoost: 10,
    bondsBoost: 10,
    equitiesReduction: 20
  },
  "3-10 years": {
    // Balanced - no major adjustments
  },
  "10+ years": {
    developedEquitiesBoost: 5,
    emergingEquitiesBoost: 5,
    bondsReduction: 10
  }
};

function calculatePortfolioMetrics(assets: AssetClass[]): {
  expectedReturn: number;
  volatility: number;
} {
  
  // Weighted average return
  const expectedReturn = assets.reduce((sum, asset) => 
    sum + (asset.expectedReturn * asset.allocation / 100), 0
  );

  // Simplified volatility calculation (assuming correlation of 0.3 between asset classes)
  const weightedVariance = assets.reduce((sum, asset) => 
    sum + Math.pow(asset.volatility * asset.allocation / 100, 2), 0
  );
  
  // Add correlation adjustment (simplified)
  const correlationAdjustment = 0.3 * assets.length * 2;
  const volatility = Math.sqrt(weightedVariance + correlationAdjustment);

  return { expectedReturn, volatility };
}

function projectPortfolioValue(
  initialInvestment: number,
  monthlyContribution: number, 
  expectedReturn: number,
  years: number
): number {
  const monthlyReturn = expectedReturn / 100 / 12;
  const months = years * 12;
  
  // Future value of initial investment
  const futureValueInitial = initialInvestment * Math.pow(1 + monthlyReturn, months);
  
  // Future value of monthly contributions (annuity)
  const futureValueMonthly = monthlyContribution * 
    (Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn;
  
  return futureValueInitial + futureValueMonthly;
}

function applyAdjustments(
  baseAllocations: Record<string, number>,
  goal?: InvestmentGoalType,
  timeline?: string
): Record<string, number> {
  const adjusted = { ...baseAllocations };
  
  // Apply goal adjustments
  if (goal && GOAL_ADJUSTMENTS[goal]) {
    const goalAdj = GOAL_ADJUSTMENTS[goal];
    
    if ('cashBoost' in goalAdj && goalAdj.cashBoost) {
      adjusted.cash = Math.min(100, adjusted.cash + goalAdj.cashBoost);
    }
    if ('bondsBoost' in goalAdj && goalAdj.bondsBoost) {
      adjusted.ukBonds += goalAdj.bondsBoost / 2;
      adjusted.globalBonds += goalAdj.bondsBoost / 2;
    }
    if ('equitiesReduction' in goalAdj && goalAdj.equitiesReduction) {
      const reductionPerEquity = goalAdj.equitiesReduction / 3;
      adjusted.ukEquities = Math.max(0, adjusted.ukEquities - reductionPerEquity);
      adjusted.developedEquities = Math.max(0, adjusted.developedEquities - reductionPerEquity);
      adjusted.emergingEquities = Math.max(0, adjusted.emergingEquities - reductionPerEquity);
    }
    if ('developedEquitiesBoost' in goalAdj && goalAdj.developedEquitiesBoost) {
      adjusted.developedEquities += goalAdj.developedEquitiesBoost;
    }
    if ('emergingEquitiesBoost' in goalAdj && goalAdj.emergingEquitiesBoost) {
      adjusted.emergingEquities += goalAdj.emergingEquitiesBoost;
    }
    if ('propertyBoost' in goalAdj && goalAdj.propertyBoost) {
      adjusted.property += goalAdj.propertyBoost;
    }
  }

  // Apply timeline adjustments
  if (timeline && TIMELINE_ADJUSTMENTS[timeline as keyof typeof TIMELINE_ADJUSTMENTS]) {
    const timeAdj = TIMELINE_ADJUSTMENTS[timeline as keyof typeof TIMELINE_ADJUSTMENTS];
    
    if ('cashBoost' in timeAdj && timeAdj.cashBoost) {
      adjusted.cash += timeAdj.cashBoost;
    }
    if ('bondsBoost' in timeAdj && timeAdj.bondsBoost) {
      adjusted.ukBonds += timeAdj.bondsBoost / 2;
      adjusted.globalBonds += timeAdj.bondsBoost / 2;
    }
    if ('equitiesReduction' in timeAdj && timeAdj.equitiesReduction) {
      const reductionPerEquity = timeAdj.equitiesReduction / 3;
      adjusted.ukEquities = Math.max(0, adjusted.ukEquities - reductionPerEquity);
      adjusted.developedEquities = Math.max(0, adjusted.developedEquities - reductionPerEquity);
      adjusted.emergingEquities = Math.max(0, adjusted.emergingEquities - reductionPerEquity);
    }
    if ('developedEquitiesBoost' in timeAdj && timeAdj.developedEquitiesBoost) {
      adjusted.developedEquities += timeAdj.developedEquitiesBoost;
    }
    if ('emergingEquitiesBoost' in timeAdj && timeAdj.emergingEquitiesBoost) {
      adjusted.emergingEquities += timeAdj.emergingEquitiesBoost;
    }
    if ('bondsReduction' in timeAdj && timeAdj.bondsReduction) {
      adjusted.ukBonds = Math.max(0, adjusted.ukBonds - timeAdj.bondsReduction / 2);
      adjusted.globalBonds = Math.max(0, adjusted.globalBonds - timeAdj.bondsReduction / 2);
    }
  }

  // Normalize to ensure total equals 100%
  const total = Object.values(adjusted).reduce((sum, val) => sum + val, 0);
  Object.keys(adjusted).forEach(key => {
    adjusted[key] = Math.round((adjusted[key] / total) * 100);
  });

  return adjusted;
}

export function generatePortfolioRecommendation(data: Partial<QuestionnaireData>): Portfolio {
  const { risk, userDetails, investmentDetails } = data;
  
  if (!risk) {
    throw new Error("Risk assessment is required");
  }

  // Get base allocation for risk level
  const portfolioTemplate = PORTFOLIO_ALLOCATIONS[risk];
  if (!portfolioTemplate) {
    throw new Error(`Invalid risk level: ${risk}`);
  }

  // Apply goal and timeline adjustments
  const adjustedAllocations = applyAdjustments(
    portfolioTemplate.allocations,
    investmentDetails?.goal,
    userDetails?.investmentTimeline
  );

  // Create asset array with allocations
  const assets: AssetClass[] = Object.entries(adjustedAllocations)
    .filter(([_, allocation]) => allocation > 0)
    .map(([key, allocation]) => {
      const assetKey = key as keyof typeof ASSET_CLASSES;
      const assetData = ASSET_CLASSES[assetKey];
      return {
        name: assetData.name,
        code: assetData.code,
        allocation,
        expectedReturn: assetData.expectedReturn,
        volatility: assetData.volatility,
        description: assetData.description
      };
    })
    .sort((a, b) => b.allocation - a.allocation); // Sort by allocation descending

  // Calculate portfolio metrics
  const { expectedReturn, volatility } = calculatePortfolioMetrics(assets);

  // Calculate projections
  const initialInvestment = investmentDetails?.initialInvestment || 1000;
  const monthlyContribution = investmentDetails?.monthlyInvestment || 0;

  const projectedValue = {
    oneYear: projectPortfolioValue(initialInvestment, monthlyContribution, expectedReturn, 1),
    fiveYear: projectPortfolioValue(initialInvestment, monthlyContribution, expectedReturn, 5),
    tenYear: projectPortfolioValue(initialInvestment, monthlyContribution, expectedReturn, 10)
  };

  const monthlyGrowth = monthlyContribution + (initialInvestment * (expectedReturn / 100 / 12));

  return {
    name: portfolioTemplate.name,
    riskLevel: portfolioTemplate.riskLevel,
    totalExpectedReturn: Math.round(expectedReturn * 10) / 10,
    totalVolatility: Math.round(volatility * 10) / 10,
    assets,
    projectedValue,
    monthlyGrowth: Math.round(monthlyGrowth * 100) / 100
  };
}