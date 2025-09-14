import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

export default function Insights({ darkMode }) {
  const sentimentData = [
    { name: "Positive", value: 60, color: "#22c55e" },
    { name: "Negative", value: 25, color: "#ef4444" },
    { name: "Neutral", value: 15, color: "#facc15" },
  ];

  const emotionData = [
    { emotion: "Joy", count: 40, color: "#3b82f6" },
    { emotion: "Anger", count: 25, color: "#ef4444" },
    { emotion: "Sadness", count: 20, color: "#6366f1" },
    { emotion: "Fear", count: 15, color: "#f97316" },
  ];

  const trendData = [
    { month: "Jan", sentiment: 70 },
    { month: "Feb", sentiment: 65 },
    { month: "Mar", sentiment: 75 },
    { month: "Apr", sentiment: 80 },
    { month: "May", sentiment: 78 },
    { month: "Jun", sentiment: 82 },
  ];

  const topKeywords = [
    { keyword: "Tax", count: 50, sentiment: "Negative", color: "#ef4444" },
    { keyword: "Education", count: 40, sentiment: "Positive", color: "#22c55e" },
    { keyword: "Healthcare", count: 35, sentiment: "Positive", color: "#22c55e" },
    { keyword: "Environment", count: 30, sentiment: "Neutral", color: "#facc15" },
  ];

  const recentComments = [
    { text: "The new tax policy is very unfair!", sentiment: "Negative", color: "#ef4444" },
    { text: "Education amendments will help students!", sentiment: "Positive", color: "#22c55e" },
    { text: "Healthcare reforms are okay, but could be better.", sentiment: "Neutral", color: "#facc15" },
  ];

  return (
    <div className={`${darkMode ? "bg-slate-900 text-white" : "bg-gray-50 text-gray-900"} min-h-screen ml p-6 flex flex-col items-center space-y-8`}>
      <h1 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 animate-pulse">
        Insights Dashboard
      </h1>

{/* Stats Cards */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl mx-auto">
  {[
    { label: "Total Comments", value: "500", color: "bg-blue-500" },
    { label: "Positive", value: "60%", color: "bg-green-500" },
    { label: "Negative", value: "25%", color: "bg-red-500" },
    { label: "Neutral", value: "15%", color: "bg-yellow-400" },
  ].map((item, idx) => (
    <div
      key={idx}
      className={`p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border ${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}
    >
      <p className="text-sm font-medium">{item.label}</p>
      <p className={`text-2xl font-bold mt-2 ${item.color} text-white p-1 rounded`}>
        {item.value}
      </p>
    </div>
  ))}
</div>



      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl">
        {/* Pie Chart */}
        <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border ${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}>
          <h2 className="text-xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
            Sentiment Distribution
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={sentimentData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={{ fill: darkMode ? "#fff" : "#000" }}
                isAnimationActive={true}
                animationDuration={1500}
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: darkMode ? "#1e293b" : "#fff", color: darkMode ? "#fff" : "#000", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Emotion Bar */}
        <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border ${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}>
          <h2 className="text-xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            Emotion Analysis
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={emotionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#e5e7eb"} />
              <XAxis dataKey="emotion" stroke={darkMode ? "#fff" : "#000"} />
              <YAxis stroke={darkMode ? "#fff" : "#000"} />
              <Tooltip contentStyle={{ backgroundColor: darkMode ? "#1e293b" : "#fff", color: darkMode ? "#fff" : "#000", borderRadius: 8 }} />
              {emotionData.map((entry, idx) => (
                <Bar key={idx} dataKey="count" fill={entry.color} animationDuration={1500} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border w-full max-w-6xl ${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}>
        <h2 className="text-xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Sentiment Trend
        </h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#e5e7eb"} />
            <XAxis dataKey="month" stroke={darkMode ? "#fff" : "#000"} />
            <YAxis stroke={darkMode ? "#fff" : "#000"} />
            <Tooltip contentStyle={{ backgroundColor: darkMode ? "#1e293b" : "#fff", color: darkMode ? "#fff" : "#000", borderRadius: 8 }} />
            <Line type="monotone" dataKey="sentiment" stroke="#8B5CF6" strokeWidth={3} animationDuration={2000} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}