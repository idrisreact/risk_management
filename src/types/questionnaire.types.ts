export type UserFormDetails = {
    age: number;
    investmentTimeline: string;
  };

 export type RiskLevel =
  | "very-conservative"
  | "conservative"
  | "moderate"
  | "aggressive"
  | "very-aggressive";

  export enum FormStep {
    BasicInfo = "Basic Info",
    RiskAssessment = "Risk Assessment",
    InvestmentDetails = "Investment Details",
    Recommendation = "Recommendation"
  }



export type InvestmentGoalType = 'Retirement' |'House Deposit' |'General Growth' |'Emergency Fund'

export type InvestmentDetails = {
    initialInvestment:number;
    monthlyInvestment:number;
    goal:InvestmentGoalType | undefined;
}


export type QuestionnaireData ={
    userDetails:UserFormDetails;
    risk:RiskLevel
    investmentDetails:InvestmentDetails
    
}