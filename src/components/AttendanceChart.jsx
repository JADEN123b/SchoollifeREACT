import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 p-3 border border-gray-700 rounded-lg shadow-lg">
        <p className="text-gray-300">{`${label}`}</p>
        <p className="text-indigo-400 font-medium">{`${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

// Custom axis tick component
const CustomizedAxisTick = ({ x, y, payload }) => {
  return (
    <g transform={`translate(${x},${y})`}>
      <text 
        x={0} 
        y={0} 
        dy={16} 
        textAnchor="middle" 
        fill="#9CA3AF" 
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

const AttendanceChartLine = () => {
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-lg font-semibold mb-4">Monthly Attendance (%)</h2>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis domain={[80, 100]} />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="attendance" 
            stroke="#2563eb" 
            strokeWidth={3} 
            dot={{ r: 4 }} 
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const AttendanceChartArea = () => {
  const gridColor = '#1F2937';
  const axisColor = '#374151';
  const textColor = '#9CA3AF';
  const lineColor = '#818CF8';
  
  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-8 shadow-lg">
      <h2 className="text-lg font-semibold text-white mb-2">Monthly Attendance (%)</h2>
      <div className="text-sm text-gray-400 mb-6">Last 12 months</div>
      <div className="relative">
        <div className="absolute inset-0 rounded-lg bg-gray-900" style={{ zIndex: 0 }} />
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart 
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.1}/>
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
              stroke="rgba(255, 255, 255, 0.05)"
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
                fill: '#4F46E5',
                stroke: '#818CF8',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const AttendanceChart = () => {
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-lg font-semibold mb-4">Monthly Attendance (%)</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis 
              domain={[85, 100]} 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
              }}
              formatter={(value) => [`${value}%`, 'Attendance']}
              labelFormatter={(label) => `Month: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="attendance" 
              stroke="#4F46E5" 
              strokeWidth={2}
              dot={{
                fill: '#4F46E5',
                stroke: '#FFFFFF',
                strokeWidth: 2,
                r: 4,
                strokeDasharray: ''
              }}
              activeDot={{
                fill: '#4F46E5',
                stroke: '#FFFFFF',
                strokeWidth: 2,
                r: 6
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendanceChartLine;