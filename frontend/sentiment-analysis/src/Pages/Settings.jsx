import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);
  const [betaFeatures, setBetaFeatures] = useState(false);

  return (
    <div className="flex min-h-screen font-sans bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* <Navbar /> */}

      <main className="flex-1  p-8">
        <h1 className="text-3xl font-bold mb-6 text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
          Settings
        </h1>
        <p className="text-gray-600 max-w-2xl mb-8">
          Customize your preferences, notifications, and interface settings for a personalized experience.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Appearance */}
          <div className="bg-gradient-to-br from-white to-purple-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">Appearance</h2>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700 font-medium">Dark Mode</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full transition-all duration-300"></div>
                <div className="absolute left-0.5 top-0.5 bg-white w-5 h-5 rounded-full shadow-md peer-checked:translate-x-5 transition-transform duration-300"></div>
              </label>
            </div>
          </div>

          {/* 2. Notifications */}
          <div className="bg-gradient-to-br from-white to-pink-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-pink-600">Notifications</h2>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700 font-medium">Email</span>
              <input type="checkbox" checked={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} className="peer sr-only" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Push</span>
              <input type="checkbox" checked={pushNotifications} onChange={() => setPushNotifications(!pushNotifications)} className="peer sr-only" />
            </div>
          </div>

          {/* 3. Auto Updates */}
          <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-blue-600">Auto Updates</h2>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Enable automatic updates</span>
              <input type="checkbox" checked={autoUpdates} onChange={() => setAutoUpdates(!autoUpdates)} className="peer sr-only" />
            </div>
          </div>

          {/* 4. Sound Alerts */}
          <div className="bg-gradient-to-br from-white to-green-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-green-600">Sound Alerts</h2>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Enable sound notifications</span>
              <input type="checkbox" checked={soundAlerts} onChange={() => setSoundAlerts(!soundAlerts)} className="peer sr-only" />
            </div>
          </div>

          {/* 5. Beta Features */}
          <div className="bg-gradient-to-br from-white to-purple-100 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">Beta Features</h2>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Try experimental features</span>
              <input type="checkbox" checked={betaFeatures} onChange={() => setBetaFeatures(!betaFeatures)} className="peer sr-only" />
            </div>
          </div>

          {/* 6. Privacy Settings */}
          <div className="bg-gradient-to-br from-white to-red-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-red-500">Privacy</h2>
            <button className="w-full py-2 bg-gradient-to-r from-red-400 to-pink-500 text-white rounded-lg hover:from-pink-500 hover:to-red-400 transition duration-300 mb-2">
              Change Password
            </button>
            <button className="w-full py-2 bg-gradient-to-r from-gray-400 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-400 transition duration-300">
              Delete Account
            </button>
          </div>

          {/* 7. Language */}
          <div className="bg-gradient-to-br from-white to-yellow-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-yellow-600">Language</h2>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>

          {/* 8. Interface Customization */}
          <div className="bg-gradient-to-br from-white to-indigo-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-indigo-600">Interface</h2>
            <button className="w-full py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-500 transition duration-300">
              Customize Layout
            </button>
          </div>

          {/* 9. Data Export */}
          <div className="bg-gradient-to-br from-white to-teal-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-teal-600">Data Export</h2>
            <button className="w-full py-2 bg-gradient-to-r from-teal-400 to-green-500 text-white rounded-lg hover:from-green-500 hover:to-teal-400 transition duration-300 mb-2">
              Export CSV
            </button>
            <button className="w-full py-2 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-lg hover:from-indigo-500 hover:to-blue-400 transition duration-300">
              Export PDF
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}