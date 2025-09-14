import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Insights from "./pages/Insights";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UploadData from "./pages/UploadData";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={`${darkMode ? "bg-slate-900 text-white" : "bg-gray-100 text-slate-900"} flex min-h-screen`}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <div className="flex-1 ml-10 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/uploaddata" element={<UploadData />} />
            <Route path="/insights" element={<Insights darkMode={darkMode} />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}