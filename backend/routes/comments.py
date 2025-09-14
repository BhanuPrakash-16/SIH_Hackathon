# !pip install vaderSentiment wordcloud seaborn

# import pandas as pd
# from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
# import matplotlib.pyplot as plt
# import seaborn as sns
# from wordcloud import WordCloud
# import re
# from collections import Counter
# import nltk
# nltk.download('stopwords')
# from nltk.corpus import stopwords

# # ===============================
# # 2) Load CSV File
# # ===============================
# # Make sure your CSV has a column "comment" or change below accordingly
# df = pd.read_excel("/content/Book1.xlsx")  # Correct for .xlsx
# #df = pd.read_csv("/content/Book1.xlsx")
# text_col = "text"   # change to 'text' if your column is named "text"

# # ===============================
# # 3) Sentiment Analysis with VADER
# # ===============================
# analyzer = SentimentIntensityAnalyzer()

# df['Scores'] = df[text_col].apply(lambda x: analyzer.polarity_scores(str(x)))
# df['Compound'] = df['Scores'].apply(lambda x: x['compound'])
# df['Predicted_Sentiment'] = df['Compound'].apply(
#     lambda c: "Positive" if c >= 0.05 else ("Negative" if c <= -0.05 else "Neutral")
# )

# # Save results to new CSV
# df[[text_col, 'Predicted_Sentiment', 'Compound']].to_csv("sentiment_results.csv", index=False)
# print("✅ Sentiment analysis completed. Results saved as 'sentiment_results.csv'.")

# # ===============================
# # 4) Word Cloud
# # ===============================
# all_text = " ".join(df[text_col].astype(str))
# wordcloud = WordCloud(width=800, height=400, background_color='white').generate(all_text)

# plt.figure(figsize=(10, 6))
# plt.imshow(wordcloud, interpolation="bilinear")
# plt.axis("off")
# plt.title("Word Cloud of Comments")
# plt.show()

# # ===============================
# # 5) Bar Graph & Pie Chart
# # ===============================
# plt.figure(figsize=(6,4))
# sns.countplot(x='Predicted_Sentiment', data=df, palette='Set2')
# plt.title("Sentiment Distribution - Bar Chart")
# plt.xlabel("Sentiment")
# plt.ylabel("Number of Comments")
# plt.show()

# plt.figure(figsize=(6,6))
# df['Predicted_Sentiment'].value_counts().plot.pie(autopct='%1.1f%%', colors=sns.color_palette('Set2'))
# plt.title("Sentiment Distribution - Pie Chart")
# plt.ylabel("")
# plt.show()

# # ===============================
# # 6) Summary (Overall Sentiment)
# # ===============================
# overall_compound = df['Compound'].mean()
# if overall_compound >= 0.05:
#     overall_sentiment = "Positive"
# elif overall_compound <= -0.05:
#     overall_sentiment = "Negative"
# else:
#     overall_sentiment = "Neutral"

# print("\n--- Overall Sentiment Summary ---")
# print("Average Compound Score:", round(overall_compound, 3))
# print("Overall Sentiment:", overall_sentiment)

# # ===============================
# # 7) Word Frequency
# # ===============================
# words = re.findall(r'\w+', all_text.lower())
# stop_words = set(stopwords.words('english'))
# filtered_words = [w for w in words if w not in stop_words]

# word_freq = Counter(filtered_words)
# top_words = word_freq.most_common(15)

# print("\n--- Top 15 Frequent Words ---")
# for word, freq in top_words:
#     print(f"{word}: {freq}")

# !pip install transformers torch

# from transformers import pipeline
# summarizer = pipeline("summarization")

# all_comments_text = " ".join(df[text_col].astype(str))[:2000]  # limit length for model

# summary = summarizer(all_comments_text, max_length=100, min_length=30, do_sample=False)
# print("\n--- AI Generated Summary ---")
# print(summary[0]['summary_text'])