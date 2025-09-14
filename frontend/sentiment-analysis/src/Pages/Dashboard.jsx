import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Download } from 'lucide-react';
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const sentimentData = [
    { name: 'Positive', value: 45, count: 540, color: '#3b82f6' },
    { name: 'Negative', value: 25, count: 300, color: '#ef4444' },
    { name: 'Neutral', value: 30, count: 360, color: '#6b7280' }
  ];

  const trendData = [
    { month: 'Jan', sentiment: 72, volume: 45 },
    { month: 'Feb', sentiment: 75, volume: 52 },
    { month: 'Mar', sentiment: 73, volume: 48 },
    { month: 'Apr', sentiment: 78, volume: 61 },
    { month: 'May', sentiment: 82, volume: 73 },
    { month: 'Jun', sentiment: 80, volume: 68 }
  ];

  const recentComments = [
    { id: 1, text: "Absolutely incredible experience!", sentiment: "Positive", emotion: "Ecstatic", date: "2024-03-18", intensity: 95 },
    { id: 2, text: "Not what I expected, quite disappointed", sentiment: "Negative", emotion: "Frustrated", date: "2024-03-18", intensity: 78 },
    { id: 3, text: "Pretty standard, nothing special here", sentiment: "Neutral", emotion: "Indifferent", date: "2024-03-17", intensity: 45 },
    { id: 4, text: "Mind-blowing support team!", sentiment: "Positive", emotion: "Amazed", date: "2024-03-17", intensity: 92 }
  ];

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen flex`}>
      {/* Fixed Navbar */}
      {/* <Navbar /> */}

      {/* Main Content */}
      <main className="flex-1 ml p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gradient bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
              Neural Dashboard
            </h1>
            <p className="text-gray-500">Real-time sentiment intelligence</p>
          </div>
          <button className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl">
            <Download className="w-5 h-5" />
            Export Data
          </button>
        </div>

        {/* Statistic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Total Comments", value: "1,247", subtitle: "Neural networks analyzed", icon: "📝" },
            { title: "Positive Rate", value: "68%", subtitle: "Sentiment classification", icon: "👍" },
            { title: "Engagement Score", value: "8.2/10", subtitle: "AI-powered insights", icon: "📊" },
            { title: "AI Accuracy", value: "94%", subtitle: "Machine learning precision", icon: "🤖" },
          ].map((card, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200">
              <div className="text-2xl">{card.icon}</div>
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <p className="text-3xl font-bold">{card.value}</p>
              <p className="text-xs text-gray-400">{card.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Sentiment Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">Sentiment Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    dataKey="value"
                    stroke="#fff"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#1f2937' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {sentimentData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm font-medium">{item.name} {item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment Trends */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4 text-purple-600">Sentiment Trends</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="sentiment" stroke="#7c3aed" fill="url(#colorUv)" />
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Comments */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-semibold mb-4 text-green-600">Recent Comments</h3>
          <div className="space-y-4 max-h-64 overflow-y-auto">
            {recentComments.map((comment) => (
              <div key={comment.id} className="border border-gray-200 rounded-md p-4 hover:shadow-md transition-all duration-300 hover:bg-gray-50">
                <p className="text-gray-800">{comment.text}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                  <span>Sentiment: <span className="font-medium">{comment.sentiment}</span></span>
                  <span>Emotion: <span className="font-medium">{comment.emotion}</span></span>
                  <span>Date: {comment.date}</span>
                  <span>Intensity: {comment.intensity}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;