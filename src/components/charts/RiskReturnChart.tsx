import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { AssetClass } from '@/lib/portfolioEngine';

interface RiskReturnChartProps {
  assets: AssetClass[];
  portfolioReturn: number;
  portfolioVolatility: number;
  className?: string;
}

interface ScatterDataPoint extends AssetClass {
  size: number; // Based on allocation
  color: string;
}

const COLORS = [
  '#10b981', // emerald-500
  '#3b82f6', // blue-500  
  '#8b5cf6', // violet-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#6366f1', // indigo-500
  '#14b8a6', // teal-500
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload?.[0]?.payload as ScatterDataPoint;
    return (
      <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200">
        <p className="font-semibold text-slate-800 mb-2">{data.name}</p>
        <div className="space-y-1">
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Expected Return:</span>
            <span className="font-semibold text-emerald-600">
              {data.expectedReturn.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Risk (Volatility):</span>
            <span className="font-semibold text-amber-600">
              {data.volatility.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Portfolio Weight:</span>
            <span className="font-semibold text-blue-600">
              {data.allocation}%
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-200">
            <p className="text-xs text-slate-500">{data.description}</p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  const data = payload as ScatterDataPoint;
  
  return (
    <circle 
      cx={cx} 
      cy={cy} 
      r={Math.max(6, data.size)} 
      fill={data.color}
      stroke="#ffffff"
      strokeWidth={2}
      className="drop-shadow-sm hover:drop-shadow-md transition-all duration-200 cursor-pointer"
      style={{
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
      }}
    />
  );
};

export const RiskReturnChart = ({ 
  assets, 
  portfolioReturn, 
  portfolioVolatility, 
  className 
}: RiskReturnChartProps) => {
  // Prepare scatter plot data
  const scatterData: ScatterDataPoint[] = assets.map((asset, index) => ({
    ...asset,
    size: Math.max(8, asset.allocation / 2), // Size based on allocation
    color: COLORS[index % COLORS.length]
  }));

  // Add portfolio point
  const portfolioPoint: ScatterDataPoint = {
    name: 'Your Portfolio',
    code: 'PORTFOLIO',
    allocation: 100,
    expectedReturn: portfolioReturn,
    volatility: portfolioVolatility,
    description: 'Your diversified portfolio combines multiple asset classes',
    size: 12,
    color: '#1f2937' // slate-800
  };

  const allData = [...scatterData, portfolioPoint];

  // Calculate chart bounds with some padding
  const minReturn = Math.min(...allData.map(d => d.expectedReturn)) - 1;
  const maxReturn = Math.max(...allData.map(d => d.expectedReturn)) + 1;
  const minVolatility = Math.min(...allData.map(d => d.volatility)) - 2;
  const maxVolatility = Math.max(...allData.map(d => d.volatility)) + 2;

  return (
    <div className={`bg-white rounded-2xl p-6 border border-slate-200 ${className}`}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Risk vs Return Analysis</h3>
        <p className="text-slate-600 text-sm">
          Compare individual asset classes with your diversified portfolio. 
          <span className="font-medium text-slate-700"> Larger circles = higher portfolio allocation</span>
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 20, right: 30, bottom: 40, left: 40 }}
            data={allData}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
            
            <XAxis
              type="number"
              dataKey="volatility"
              domain={[minVolatility, maxVolatility]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              label={{ 
                value: 'Risk (Volatility %)', 
                position: 'bottom',
                offset: -10,
                style: { textAnchor: 'middle', fontSize: '12px', fill: '#64748b' }
              }}
            />
            
            <YAxis
              type="number"
              dataKey="expectedReturn"
              domain={[minReturn, maxReturn]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              label={{ 
                value: 'Expected Return (%)', 
                angle: -90, 
                position: 'insideLeft',
                style: { textAnchor: 'middle', fontSize: '12px', fill: '#64748b' }
              }}
            />

            {/* Reference lines for portfolio position */}
            <ReferenceLine 
              x={portfolioVolatility} 
              stroke="#1f2937" 
              strokeDasharray="2 2" 
              strokeOpacity={0.3}
            />
            <ReferenceLine 
              y={portfolioReturn} 
              stroke="#1f2937" 
              strokeDasharray="2 2" 
              strokeOpacity={0.3}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Scatter
              data={allData}
              fill="#8884d8"
              shape={<CustomDot />}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        {allData.map((item) => (
          <div key={item.code} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full shadow-sm"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm font-medium text-slate-700">
              {item.name === 'Your Portfolio' ? '🎯 ' : ''}{item.name}
              {item.name !== 'Your Portfolio' && ` (${item.allocation}%)`}
            </span>
          </div>
        ))}
      </div>

      {/* Key insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200 text-center">
          <div className="text-2xl font-bold text-emerald-700">
            {portfolioReturn.toFixed(1)}%
          </div>
          <div className="text-sm text-emerald-600 font-medium">Portfolio Return</div>
        </div>
        
        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200 text-center">
          <div className="text-2xl font-bold text-amber-700">
            {portfolioVolatility.toFixed(1)}%
          </div>
          <div className="text-sm text-amber-600 font-medium">Portfolio Risk</div>
        </div>
        
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 text-center">
          <div className="text-2xl font-bold text-blue-700">
            {(portfolioReturn / portfolioVolatility).toFixed(2)}
          </div>
          <div className="text-sm text-blue-600 font-medium">Risk-Adjusted Return</div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-slate-50 rounded-lg">
        <h4 className="font-semibold text-slate-800 mb-2">📊 Chart Guide</h4>
        <div className="text-sm text-slate-700 space-y-1">
          <p>• <strong>Top-left quadrant:</strong> Low risk, high return (ideal but rare)</p>
          <p>• <strong>Top-right quadrant:</strong> High risk, high return (growth investments)</p>
          <p>• <strong>Bottom-left quadrant:</strong> Low risk, low return (safe investments)</p>
          <p>• <strong>🎯 Your Portfolio:</strong> Balanced position through diversification</p>
        </div>
      </div>
    </div>
  );
};