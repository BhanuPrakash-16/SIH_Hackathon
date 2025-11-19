import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  // Apply the theme to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const linkClasses = "block cursor-pointer hover:text-blue-400 transition";
  const activeClasses = "text-blue-400 font-semibold";

  return (
    <aside className="w-56 bg-slate-900 text-white dark:bg-slate-800 flex flex-col justify-between p-5 min-h-screen">
      <div>
        <h2 className="text-xl font-bold mb-6">SentimentLens</h2>
        <ul className="space-y-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              🏠 Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              📊 Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/uploaddata"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              📂 Upload Data
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/insights"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              💡 Insights
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              ⚙ Settings
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              👤 Profile
            </NavLink>
          </li>
        </ul>
      </div>

      
      
    </aside>
  );
}
