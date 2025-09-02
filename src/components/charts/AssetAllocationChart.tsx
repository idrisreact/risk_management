import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { AssetClass } from '@/lib/portfolioEngine';

interface AssetAllocationChartProps {
  assets: AssetClass[];
  className?: string;
}

interface ChartDataPoint extends AssetClass {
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
    const data = payload?.[0]?.payload as ChartDataPoint;
    return (
      <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200">
        <p className="font-semibold text-slate-800 mb-2">{data.name}</p>
        <div className="space-y-1">
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Allocation:</span>
            <span className="font-bold text-lg" style={{ color: data.color }}>
              {data.allocation}%
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Expected Return:</span>
            <span className="font-semibold text-slate-700">
              {data.expectedReturn.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-sm text-slate-600">Volatility:</span>
            <span className="font-semibold text-slate-700">
              {data.volatility.toFixed(1)}%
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

const CustomLegend = (props: any) => {
  const { payload } = props;
  return (
    <div className="flex flex-wrap gap-3 justify-center mt-4">
      {payload.map((entry: any, index: number) => (
        <div key={`legend-${index}`} className="flex items-center space-x-2">
          <div 
            className="w-3 h-3 rounded-full shadow-sm"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm font-medium text-slate-700">
            {entry.value}: {entry.payload.allocation}%
          </span>
        </div>
      ))}
    </div>
  );
};

const renderCustomizedLabel = (entry: any) => {
  // Only show label for allocations >= 5%
  if (entry?.payload?.allocation >= 5) {
    return `${entry.payload.allocation}%`;
  }
  return '';
};

export const AssetAllocationChart = ({ assets, className }: AssetAllocationChartProps) => {
  // Prepare chart data with colors
  const chartData: ChartDataPoint[] = assets.map((asset, index) => ({
    ...asset,
    color: COLORS[index % COLORS.length]
  }));

  // Calculate diversification score
  const diversificationScore = Math.min(100, Math.round(
    (1 - Math.max(...assets.map(a => a.allocation / 100)) * 2) * 100
  ));

  return (
    <div className={`bg-white rounded-2xl p-6 border border-slate-200 ${className}`}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Asset Allocation</h3>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Portfolio diversification across {assets.length} asset classes</span>
          <div className="flex items-center space-x-2">
            <span>Diversification Score:</span>
            <span className={`font-semibold px-2 py-1 rounded-full text-xs ${
              diversificationScore >= 80 ? 'bg-emerald-100 text-emerald-700' :
              diversificationScore >= 60 ? 'bg-amber-100 text-amber-700' :
              'bg-red-100 text-red-700'
            }`}>
              {diversificationScore}/100
            </span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={120}
              innerRadius={60}
              fill="#8884d8"
              dataKey="allocation"
              strokeWidth={2}
              stroke="#ffffff"
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  style={{
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Asset breakdown list */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <div className="grid grid-cols-1 gap-3">
          {chartData.map((asset) => (
            <div key={asset.code} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full shadow-sm flex-shrink-0"
                  style={{ backgroundColor: asset.color }}
                />
                <div>
                  <div className="font-semibold text-slate-800 text-sm">{asset.name}</div>
                  <div className="text-xs text-slate-600">{asset.description}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-800">{asset.allocation}%</div>
                <div className="text-xs text-slate-600">{asset.expectedReturn.toFixed(1)}% return</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk summary */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-800 mb-2">💡 Portfolio Insights</h4>
        <div className="text-sm text-blue-700 space-y-1">
          <p>• Largest allocation: {Math.max(...assets.map(a => a.allocation))}% in {assets.find(a => a.allocation === Math.max(...assets.map(a => a.allocation)))?.name}</p>
          <p>• Geographic diversification: {assets.filter(a => a.name.includes('UK')).length > 0 ? 'UK & International' : 'International focus'}</p>
          <p>• Asset classes: {assets.length} different types for risk management</p>
        </div>
      </div>
    </div>
  );
};