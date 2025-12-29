
import { GoogleGenAI, Type } from "@google/genai";
import { SentimentReport, SentimentType } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeSentiment = async (content: string, mimeType: string): Promise<SentimentReport> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
    Act as a Tier-1 McKinsey Research Director and Data Scientist. 
    Analyze the following feedback data for a million-dollar enterprise report.
    Feedback content: "${content.substring(0, 30000)}"
    
    CRITICAL INSTRUCTIONS:
    1. Overall Sentiment: Must be one of (Positive, Negative, Neutral, Mixed).
    2. Data for Charts:
       - timelineData: Provide exactly 10 distinct daily data points showing the trend.
       - categories: Provide detailed scores for (Product, Experience, Value, Support).
       - wordCloud: Extract the 15 most semantically significant keywords.
    3. Qualitative Insights:
       - customerSummary: A 2-sentence powerful board-level summary.
       - keyPoints: 6 specific observations.
       - actionItems: 5 high-impact strategic recommendations.
    4. Sentiment Metrics: Provide mathematically sound Score, Polarity, and Subjectivity.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallSentiment: { type: Type.STRING },
          sentimentScore: { type: Type.NUMBER },
          averagePolarity: { type: Type.NUMBER },
          averageSubjectivity: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          customerSummary: { type: Type.STRING },
          actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
          categories: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sentiment: { type: Type.STRING },
                score: { type: Type.NUMBER }
              },
              required: ["name", "sentiment", "score"]
            }
          },
          timelineData: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                score: { type: Type.NUMBER }
              }
            }
          },
          wordCloud: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                value: { type: Type.NUMBER }
              }
            }
          }
        },
        required: [
          "overallSentiment", 
          "sentimentScore", 
          "averagePolarity", 
          "averageSubjectivity", 
          "summary", 
          "keyPoints", 
          "customerSummary", 
          "actionItems", 
          "categories",
          "timelineData",
          "wordCloud"
        ]
      }
    }
  });

  try {
    const report = JSON.parse(response.text) as SentimentReport;
    return report;
  } catch (e) {
    throw new Error("AI output was not valid JSON. Please try again.");
  }
};
