import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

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
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-lg font-semibold mb-4">Monthly Attendance (%)</h2>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis domain={[80, 100]} />
          <Tooltip />
          <Line type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}