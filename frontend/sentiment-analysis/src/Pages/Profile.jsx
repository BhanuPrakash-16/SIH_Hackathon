import React from "react";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const Profile = () => {
  return (
    <div className="flex min-h-screen font-sans bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* <Navbar /> */}

      <main className="flex-1 ml p-8">
        <h1 className="text-3xl font-bold mb-8 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse">
          My Government Profile
        </h1>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Profile Photo Section */}
          <Card className="w-full md:w-1/3 p-6 flex flex-col items-center bg-white shadow-md rounded-xl hover:shadow-xl transition-all duration-300">
            <div className="h-48 w-48 rounded-lg bg-gray-200 flex items-center justify-center text-4xl text-gray-400">
              👤
            </div>
            <h2 className="mt-4 text-xl font-semibold text-purple-700">Your Name</h2>
            <p className="text-gray-500 text-sm mt-1">Government Official</p>
          </Card>

          {/* Form Section */}
          <Card className="w-full md:w-2/3 p-6 bg-white shadow-md rounded-xl hover:shadow-xl transition-all duration-300">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: "Full Name", type: "text", placeholder: "Enter full name" },
                  { label: "Date of Birth", type: "date" },
                  { label: "Gender", type: "text", placeholder: "Enter gender" },
                  { label: "Government ID Number", type: "text", placeholder: "Enter government ID" },
                  { label: "Street Address", type: "text", placeholder: "Enter street address", full: true },
                  { label: "City", type: "text", placeholder: "Enter city" },
                  { label: "State", type: "text", placeholder: "Enter state" },
                  { label: "ZIP Code", type: "text", placeholder: "Enter ZIP code" },
                  { label: "Phone Number", type: "tel", placeholder: "Enter phone number" },
                  { label: "Email Address", type: "email", placeholder: "Enter email address" },
                ].map((field, idx) => (
                  <div key={idx} className={field.full ? "col-span-full" : ""}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder || ""}
                      className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>

              <div className="text-right">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Optional Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {[
            { title: "Department", value: "Ministry of Data & Analytics", color: "from-purple-100 to-purple-200" },
            { title: "Position", value: "Senior Analyst", color: "from-blue-100 to-blue-200" },
            { title: "Years of Service", value: "8 Years", color: "from-pink-100 to-pink-200" },
          ].map((info, idx) => (
            <Card
              key={idx}
              className={`p-6 bg-gradient-to-br ${info.color} rounded-xl shadow-md hover:shadow-xl transition-all duration-300`}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{info.title}</h3>
              <p className="text-gray-600">{info.value}</p>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Profile;