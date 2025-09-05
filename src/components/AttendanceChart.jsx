import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";
import { useTheme } from '../context/ThemeContext';

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="text-gray-600 dark:text-gray-300">{`${label}`}</p>
        <p className="text-blue-600 dark:text-blue-400 font-medium">{`${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

// Custom axis tick component
const CustomizedAxisTick = ({ x, y, payload }) => {
  const { darkMode } = useTheme();
  return (
    <g transform={`translate(${x},${y})`}>
      <text 
        x={0} 
        y={0} 
        dy={16} 
        textAnchor="middle" 
        fill={darkMode ? "#9CA3AF" : "#6B7280"} 
        fontSize={12}
      >
        {payload.value}
      </text>
    </g>
  );
};

const data = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 90 },
  { month: "Mar", attendance: 94 },
  { month: "Apr", attendance: 95 },
  { month: "May", attendance: 93 },
  { month: "Jun", attendance: 96 },
  { month: "Jul", attendance: 97 },
  { month: "Aug", attendance: 96 },
  { month: "Sep", attendance: 95 },
  { month: "Oct", attendance: 98 },
  { month: "Nov", attendance: 97 },
  { month: "Dec", attendance: 99 },
];

export default function AttendanceChart() {
  const { darkMode } = useTheme();
  
  const gridColor = darkMode ? '#374151' : '#E5E7EB';
  const axisColor = darkMode ? '#4B5563' : '#D1D5DB';
  const textColor = darkMode ? '#9CA3AF' : '#6B7280';
  const lineColor = darkMode ? '#60A5FA' : '#3B82F6';
  const dotFill = darkMode ? '#3B82F6' : '#2563EB';
  const dotStroke = darkMode ? '#1E40AF' : '#1E40AF';
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-8 shadow-lg">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Monthly Attendance (%)</h2>
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">Last 12 months</div>
      <div className="relative">
        <div className={`absolute inset-0 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`} style={{ zIndex: 0 }} />
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart 
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={darkMode ? '#3b82f6' : '#2563eb'} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={darkMode ? '#3b82f6' : '#2563eb'} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="month" 
              tick={<CustomizedAxisTick />}
              axisLine={{ stroke: axisColor }}
              tickLine={{ stroke: axisColor }}
            />
            <YAxis 
              domain={[80, 100]} 
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={{ stroke: axisColor }}
              tickLine={{ stroke: axisColor }}
            />
            <CartesianGrid 
              vertical={false} 
              strokeDasharray="3 3" 
              stroke={darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}
            />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ stroke: axisColor, strokeWidth: 1 }}
              wrapperStyle={{ outline: 'none' }}
            />
            <Area 
              type="monotone" 
              dataKey="attendance" 
              stroke={lineColor}
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorAttendance)"
              activeDot={{ 
                r: 8, 
                fill: darkMode ? '#3B82F6' : '#2563EB',
                stroke: darkMode ? '#93C5FD' : '#60A5FA',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}