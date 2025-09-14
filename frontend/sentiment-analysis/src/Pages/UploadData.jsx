import React, { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function UploadData() {
  const [file, setFile] = useState(null);
  const [legislationTopic, setLegislationTopic] = useState("");
  const [stakeholderType, setStakeholderType] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file before submitting.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);

      // Optional: send metadata too
      formData.append("legislation_topic", legislationTopic);
      formData.append("stakeholder_type", stakeholderType);

      // 🔥 Call backend API
      const res = await axios.post("http://localhost:5000/sentiment/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      {/* <Navbar /> */}

      {/* Main content */}
      <main className="flex-1 ml p-6 bg-gray-50 min-h-screen">
        <div className="bg-white shadow rounded-xl p-8 max-w-3xl mx-auto">
          <h1 className="text-xl font-semibold text-gray-800 mb-2">
            Upload Stakeholder Comments
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Upload or paste comments from stakeholders for sentiment analysis
          </p>

          {/* Metadata inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Legislation Topic <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={legislationTopic}
                onChange={(e) => setLegislationTopic(e.target.value)}
                placeholder="e.g., Environmental Protection Act 2024"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stakeholder Type <span className="text-red-500">*</span>
              </label>
              <select
                value={stakeholderType}
                onChange={(e) => setStakeholderType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select stakeholder type</option>
                <option value="business">Business</option>
                <option value="ngo">NGO</option>
                <option value="government">Government</option>
                <option value="individual">Individual</option>
              </select>
            </div>
          </div>

          {/* File Upload Box */}
          <div className="mb-6">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-10 text-center bg-gray-50 cursor-pointer hover:border-blue-500 transition"
            >
              <span className="text-4xl mb-2">📤</span>
              <p className="text-base font-medium text-gray-700">
                Drop files here or click to browse
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Supports CSV or XLSX files
              </p>
              <input
                id="file-upload"
                type="file"
                accept=".csv,.xlsx"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {file && (
              <p className="mt-2 text-sm text-gray-600 text-center">
                Selected file: <strong>{file.name}</strong>
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {loading ? "Analyzing..." : "Analyze Comments"}
          </button>

          {/* Show Results */}
          {result && (
            <div className="mt-6 p-4 bg-gray-100 rounded-lg">
              <h2 className="text-lg font-semibold mb-2">Analysis Results</h2>
              <p><strong>Overall Sentiment:</strong> {result.overall_sentiment}</p>
              <p><strong>Average Compound Score:</strong> {result.average_compound}</p>
              <p className="mt-2"><strong>AI Summary:</strong> {result.summary}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
