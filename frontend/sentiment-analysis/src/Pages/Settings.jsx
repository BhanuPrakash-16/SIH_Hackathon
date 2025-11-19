import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [betaFeatures, setBetaFeatures] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-600 mb-10">
          Manage your preferences and account configuration.
        </p>

        {/* Settings Container */}
        <div className="space-y-10 max-w-3xl">

          {/* Section 1 — Notifications */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Notifications</h2>

            <div className="flex items-center justify-between py-2">
              <span>Email Notifications</span>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={() => setEmailNotifications(!emailNotifications)}
                className="toggle-checkbox"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <span>Push Notifications</span>
              <input
                type="checkbox"
                checked={pushNotifications}
                onChange={() => setPushNotifications(!pushNotifications)}
                className="toggle-checkbox"
              />
            </div>
          </div>

          {/* Section 2 — App Settings */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Application</h2>

            <div className="flex items-center justify-between py-2">
              <span>Enable Auto Updates</span>
              <input
                type="checkbox"
                checked={autoUpdates}
                onChange={() => setAutoUpdates(!autoUpdates)}
                className="toggle-checkbox"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <span>Enable Beta Features</span>
              <input
                type="checkbox"
                checked={betaFeatures}
                onChange={() => setBetaFeatures(!betaFeatures)}
                className="toggle-checkbox"
              />
            </div>
          </div>

          {/* Section 3 — Account */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Account</h2>

            <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Change Password
            </button>

            <button className="w-full mt-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Delete Account
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
