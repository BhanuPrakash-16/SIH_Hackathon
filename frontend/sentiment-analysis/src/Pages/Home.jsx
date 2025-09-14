import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Home() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [wordCloudUrl, setWordCloudUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return alert("Please enter some text first!");
    setLoading(true);

    try {
      // Sentiment + Summary
      const res = await axios.post("http://127.0.0.1:5000/sentiment/analyze", {
        text,
      });

      setAnalysis(res.data);

      // Word Cloud
      const wordRes = await axios.post(
        "http://127.0.0.1:5000/sentiment/wordcloud",
        { text },
        { responseType: "blob" } // get image as blob
      );

      const imageUrl = URL.createObjectURL(wordRes.data);
      setWordCloudUrl(imageUrl);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Check console.");
    }

    setLoading(false);
  };

  return (
    <div className="flex h-screen font-sans">
      {/* Sidebar */}
      {/* <Navbar /> */}

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-2">Welcome to SentimentLens</h1>
        <p className="text-slate-600">
          Analyze sentiment, generate summaries, and create word clouds from your text content
        </p>

        {/* Input Section */}
        <div className="flex gap-6 mt-6 flex-col md:flex-row">
          {/* Text Area */}
          <div className="flex-1 flex flex-col">
            <label className="font-semibold mb-2">Paste your text here:</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your content..."
              className="flex-1 border border-slate-300 rounded-lg p-3 resize-none"
            ></textarea>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Run Analysis"}
          </button>

          {/* Display Results */}
          {analysis && (
            <div className="mt-6 space-y-3">
              <p>
                <strong>Overall Sentiment:</strong> {analysis.overall_sentiment}
              </p>
              <p>
                <strong>Average Compound:</strong> {analysis.average_compound}
              </p>
              <p>
                <strong>AI Summary:</strong> {analysis.summary}
              </p>
            </div>
          )}

          {/* Word Cloud */}
          {wordCloudUrl && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Word Cloud</h3>
              <img
                src={wordCloudUrl}
                alt="Word Cloud"
                className="w-full max-w-lg border rounded-lg shadow"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
