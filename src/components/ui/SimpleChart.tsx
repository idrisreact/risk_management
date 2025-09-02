import { useState } from 'react';

interface ChartPoint {
  year: number;
  value: number;
  contributions: number;
}

interface SimpleChartProps {
  data: ChartPoint[];
  width?: number;
  height?: number;
  className?: string;
}

export const SimpleChart = ({ data, width = 600, height = 300, className }: SimpleChartProps) => {
  const [hoveredPoint, setHoveredPoint] = useState<ChartPoint | null>(null);

  const padding = 60;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const minYear = Math.min(...data.map(d => d.year));
  const maxYear = Math.max(...data.map(d => d.year));
  const maxValue = Math.max(...data.map(d => d.value));

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('en-GB', { 
      style: 'currency', 
      currency: 'GBP', 
      maximumFractionDigits: 0,
      notation: value > 100000 ? 'compact' : 'standard'
    }).format(value);

  const getX = (year: number) => padding + ((year - minYear) / (maxYear - minYear)) * chartWidth;
  const getY = (value: number) => padding + (1 - value / maxValue) * chartHeight;

  const portfolioPath = data.map((point, index) => {
    const x = getX(point.year);
    const y = getY(point.value);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const contributionsPath = data.map((point, index) => {
    const x = getX(point.year);
    const y = getY(point.contributions);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const yearLabels = [2025, 2030, 2035].filter(year => year >= minYear && year <= maxYear);

  return (
    <div className={`relative ${className}`}>
      <svg
        width={width}
        height={height}
        className="overflow-visible"
        viewBox={`0 0 ${width} ${height}`}
      >
        <defs>
          <linearGradient id="portfolioGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.1"/>
          </linearGradient>
          <linearGradient id="contributionsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1"/>
          </linearGradient>
        </defs>

        {/* Y-axis grid lines and labels */}
        {[0, 50000, 100000, 200000, 300000].filter(val => val <= maxValue).map((value) => {
          const y = getY(value);
          return (
            <g key={value}>
              <line 
                x1={padding} 
                y1={y} 
                x2={width - padding} 
                y2={y} 
                stroke="#e2e8f0" 
                strokeWidth="1"
              />
              <text 
                x={padding - 10} 
                y={y + 5} 
                textAnchor="end" 
                className="text-xs fill-slate-500 font-medium"
              >
                {value === 0 ? '0' : formatCurrency(value)}
              </text>
            </g>
          );
        })}

        {/* X-axis grid lines and labels */}
        {yearLabels.map((year) => {
          const x = getX(year);
          return (
            <g key={year}>
              <line 
                x1={x} 
                y1={padding} 
                x2={x} 
                y2={height - padding} 
                stroke="#e2e8f0" 
                strokeWidth="1"
              />
              <text 
                x={x} 
                y={height - padding + 20} 
                textAnchor="middle" 
                className="text-xs fill-slate-500 font-medium"
              >
                {year}
              </text>
            </g>
          );
        })}

        {/* Area fills */}
        <path d={portfolioPath + ` L ${getX(maxYear)} ${getY(0)} L ${getX(minYear)} ${getY(0)} Z`} fill="url(#portfolioGradient)" />
        <path d={contributionsPath + ` L ${getX(maxYear)} ${getY(0)} L ${getX(minYear)} ${getY(0)} Z`} fill="url(#contributionsGradient)" />

        {/* Lines */}
        <path 
          d={portfolioPath} 
          fill="none" 
          stroke="#10b981" 
          strokeWidth="3" 
          className="drop-shadow-sm"
        />
        <path 
          d={contributionsPath} 
          fill="none" 
          stroke="#f59e0b" 
          strokeWidth="2" 
          strokeDasharray="5,5"
        />

        {/* Data points */}
        {data.map((point) => {
          const x = getX(point.year);
          const yValue = getY(point.value);
          const yContrib = getY(point.contributions);
          
          return (
            <g key={point.year}>
              <circle
                cx={x}
                cy={yValue}
                r="5"
                fill="#10b981"
                stroke="white"
                strokeWidth="2"
                className="cursor-pointer hover:r-6 transition-all duration-200 drop-shadow-md"
                onMouseEnter={() => setHoveredPoint(point)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              <circle
                cx={x}
                cy={yContrib}
                r="3"
                fill="#f59e0b"
                stroke="white"
                strokeWidth="1"
              />
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-sm"></div>
          <span className="text-sm font-medium text-slate-700">Portfolio Value</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-1 bg-amber-500 opacity-75"></div>
          <span className="text-sm font-medium text-slate-700">Contributions</span>
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredPoint && (
        <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-lg border border-slate-200 z-10">
          <div className="text-sm font-semibold text-slate-800">
            Year {hoveredPoint.year}
          </div>
          <div className="text-sm text-emerald-600">
            Portfolio: {formatCurrency(hoveredPoint.value)}
          </div>
          <div className="text-sm text-amber-600">
            Contributed: {formatCurrency(hoveredPoint.contributions)}
          </div>
        </div>
      )}
    </div>
  );
};