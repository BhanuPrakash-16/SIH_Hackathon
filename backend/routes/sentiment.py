# backend/routes/sentiment.py
from flask import Blueprint, request, jsonify, send_file
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from wordcloud import WordCloud
import pandas as pd
import matplotlib.pyplot as plt
import re, io
from collections import Counter
import nltk
from nltk.corpus import stopwords
from transformers import pipeline

# Download stopwords once
nltk.download('stopwords')

sentiment_bp = Blueprint("sentiment", __name__)

# Initialize models
analyzer = SentimentIntensityAnalyzer()
summarizer = pipeline("summarization")


@sentiment_bp.route('/analyze', methods=['POST'])
def analyze_file():
    text_data = None

    # Case 1: File upload
    if 'file' in request.files:
        file = request.files['file']
        if file.filename.endswith(".xlsx"):
            df = pd.read_excel(file)
        elif file.filename.endswith(".csv"):
            df = pd.read_csv(file)
        else:
            return jsonify({"error": "Only .xlsx or .csv supported"}), 400

        text_col = "text"  # expected column name
        if text_col not in df.columns:
            return jsonify({"error": f"Column '{text_col}' not found"}), 400

        text_data = " ".join(df[text_col].astype(str))

    # Case 2: Direct prompt from frontend
    elif request.is_json and "text" in request.json:
        text_data = request.json["text"]

    else:
        return jsonify({"error": "No input provided. Upload a file or send JSON with 'text'"}), 400

    # Sentiment analysis
    df = pd.DataFrame([text_data], columns=['text'])
    df['Scores'] = df['text'].apply(lambda x: analyzer.polarity_scores(str(x)))
    df['Compound'] = df['Scores'].apply(lambda x: x['compound'])
    df['Predicted_Sentiment'] = df['Compound'].apply(
        lambda c: "Positive" if c >= 0.05 else ("Negative" if c <= -0.05 else "Neutral")
    )

    overall_compound = df['Compound'].mean()
    if overall_compound >= 0.05:
        overall_sentiment = "Positive"
    elif overall_compound <= -0.05:
        overall_sentiment = "Negative"
    else:
        overall_sentiment = "Neutral"

    # AI summary
    summary = summarizer(text_data[:2000], max_length=100, min_length=30, do_sample=False)

    return jsonify({
        "overall_sentiment": overall_sentiment,
        "average_compound": round(overall_compound, 3),
        "summary": summary[0]['summary_text']
    })



@sentiment_bp.route('/wordcloud', methods=['POST'])
def generate_wordcloud():
    text_data = None

    # Case 1: File upload
    if 'file' in request.files:
        file = request.files['file']
        if file.filename.endswith(".xlsx"):
            df = pd.read_excel(file)
        elif file.filename.endswith(".csv"):
            df = pd.read_csv(file)
        else:
            return jsonify({"error": "Only .xlsx or .csv supported"}), 400

        text_col = "text"
        if text_col not in df.columns:
            return jsonify({"error": f"Column '{text_col}' not found"}), 400

        text_data = " ".join(df[text_col].astype(str))

    # Case 2: Direct prompt from frontend
    elif request.is_json and "text" in request.json:
        text_data = request.json["text"]

    else:
        return jsonify({"error": "No input provided. Upload a file or send JSON with 'text'"}), 400

    # Generate wordcloud
    wordcloud = WordCloud(width=800, height=400, background_color='white').generate(text_data)

    img_io = io.BytesIO()
    plt.figure(figsize=(10, 6))
    plt.imshow(wordcloud, interpolation="bilinear")
    plt.axis("off")
    plt.tight_layout(pad=0)
    plt.savefig(img_io, format="PNG")
    plt.close()
    img_io.seek(0)

    return send_file(img_io, mimetype="image/png")
