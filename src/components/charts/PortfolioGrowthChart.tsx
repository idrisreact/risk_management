import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Portfolio } from '@/lib/portfolioEngine';

interface ChartDataPoint {
  year: number;
  portfolioValue: number;
  contributions: number;
  gains: number;
  label: string;
}

interface PortfolioGrowthChartProps {
  portfolio: Portfolio;
  initialInvestment: number;
  monthlyContribution: number;
  className?: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload?.[0]?.payload as ChartDataPoint;
    const formatCurrency = (value: number) => 
      new Intl.NumberFormat('en-GB', { 
        style: 'currency', 
        currency: 'GBP', 
        maximumFractionDigits: 0 
      }).format(value);

    return (
      <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200">
        <p className="font-semibold text-slate-800 mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Portfolio Value:</span>
            </div>
            <span className="font-semibold text-emerald-600">
              {formatCurrency(data.portfolioValue)}
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Total Contributed:</span>
            </div>
            <span className="font-semibold text-blue-600">
              {formatCurrency(data.contributions)}
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Investment Gains:</span>
            </div>
            <span className="font-semibold text-purple-600">
              {formatCurrency(data.gains)}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const PortfolioGrowthChart = ({ 
  portfolio, 
  initialInvestment, 
  monthlyContribution,
  className 
}: PortfolioGrowthChartProps) => {
  const currentYear = new Date().getFullYear();
  
  // Generate comprehensive chart data
  const chartData: ChartDataPoint[] = [
    {
      year: currentYear,
      portfolioValue: initialInvestment,
      contributions: initialInvestment,
      gains: 0,
      label: `${currentYear} (Start)`
    },
    {
      year: currentYear + 1,
      portfolioValue: portfolio.projectedValue.oneYear,
      contributions: initialInvestment + (monthlyContribution * 12),
      gains: portfolio.projectedValue.oneYear - (initialInvestment + (monthlyContribution * 12)),
      label: `${currentYear + 1} (1 Year)`
    },
    {
      year: currentYear + 5,
      portfolioValue: portfolio.projectedValue.fiveYear,
      contributions: initialInvestment + (monthlyContribution * 60),
      gains: portfolio.projectedValue.fiveYear - (initialInvestment + (monthlyContribution * 60)),
      label: `${currentYear + 5} (5 Years)`
    },
    {
      year: currentYear + 10,
      portfolioValue: portfolio.projectedValue.tenYear,
      contributions: initialInvestment + (monthlyContribution * 120),
      gains: portfolio.projectedValue.tenYear - (initialInvestment + (monthlyContribution * 120)),
      label: `${currentYear + 10} (10 Years)`
    }
  ];

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('en-GB', { 
      style: 'currency', 
      currency: 'GBP', 
      maximumFractionDigits: 0,
      notation: value > 100000 ? 'compact' : 'standard'
    }).format(value);

  const formatYear = (tickItem: number) => {
    const years = tickItem - currentYear;
    return years === 0 ? 'Today' : `${years}Y`;
  };

  return (
    <div className={`bg-white rounded-2xl p-6 border border-slate-200 ${className}`}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Portfolio Growth Projection</h3>
        <p className="text-slate-600 text-sm">
          Based on {formatCurrency(initialInvestment)} initial + {formatCurrency(monthlyContribution)}/month at {portfolio.totalExpectedReturn.toFixed(1)}% expected return
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <defs>
              <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
              </linearGradient>
              <linearGradient id="contributionsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02}/>
              </linearGradient>
              <linearGradient id="gainsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
            
            <XAxis 
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickFormatter={formatYear}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickFormatter={formatCurrency}
              width={80}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            
            {/* Portfolio Value Area */}
            <Area
              type="monotone"
              dataKey="portfolioValue"
              stackId="1"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#portfolioGradient)"
              name="Portfolio Value"
              dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
            />
            
            {/* Contributions Area */}
            <Area
              type="monotone"
              dataKey="contributions"
              stackId="2"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#contributionsGradient)"
              name="Total Contributions"
              strokeDasharray="5 5"
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
            
            {/* Gains Area (calculated difference) */}
            <Area
              type="monotone"
              dataKey="gains"
              stackId="3"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#gainsGradient)"
              name="Investment Gains"
              strokeDasharray="8 4"
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Key metrics below chart */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">
            {formatCurrency(portfolio.projectedValue.tenYear)}
          </div>
          <div className="text-sm text-slate-600 font-medium">Projected Value (10Y)</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {formatCurrency(initialInvestment + (monthlyContribution * 120))}
          </div>
          <div className="text-sm text-slate-600 font-medium">Total Contributed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {formatCurrency(portfolio.projectedValue.tenYear - (initialInvestment + (monthlyContribution * 120)))}
          </div>
          <div className="text-sm text-slate-600 font-medium">Potential Gains</div>
        </div>
      </div>
    </div>
  );
};