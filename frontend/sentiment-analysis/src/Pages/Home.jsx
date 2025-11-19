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
      const res = await axios.post("http://127.0.0.1:5000/sentiment/analyze", {
        text,
      });

      setAnalysis(res.data);

      const wordRes = await axios.post(
        "http://127.0.0.1:5000/sentiment/wordcloud",
        { text },
        { responseType: "blob" }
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
    <div className="flex h-screen bg-slate-50 text-slate-900">

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-slate-50">
        <h1 className="text-3xl font-bold mb-2">Welcome to SentimentLens</h1>
        <p className="text-slate-600">
          Analyze sentiment, generate summaries, and create word clouds from your text content.
        </p>

        {/* Input Section */}
        <div className="mt-6">
          <label className="font-semibold mb-2 block">Paste your text here:</label>
          <textarea
  value={text}
  onChange={(e) => setText(e.target.value)}
  placeholder="Type or paste your content..."
  className="
    w-full min-h-[240px]
    bg-white
    border border-slate-300
    rounded-2xl
    p-5
    text-lg
    leading-relaxed
    shadow-sm
    focus:outline-none
    focus:ring-4 focus:ring-blue-100
    focus:border-blue-500
    transition-all
    resize-none
  "
></textarea>

        </div>

        {/* Results Section */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md border border-slate-200">
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg 
                       hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Run Analysis"}
          </button>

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
                className="w-full max-w-lg border border-slate-300 
                           rounded-lg shadow"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
