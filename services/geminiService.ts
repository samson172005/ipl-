
import { GoogleGenAI, Type } from "@google/genai";
import { MatchInput, AnalysisResult } from "../types";
import { TEAM_DATA, VENUE_STATS } from "../data";

const RETRY_COUNT = 3;
const INITIAL_DELAY = 4000;

async function callWithRetry<T>(fn: () => Promise<T>, retries = RETRY_COUNT, delay = INITIAL_DELAY): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const errorMessage = error?.message || "";
    const isRateLimit = errorMessage.includes('429') || error?.status === 429 || error?.code === 429;
    const isQuotaExhausted = errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('quota') || errorMessage.includes('429');
    const isNotFound = errorMessage.includes('Requested entity was not found');

    if (isNotFound) {
      throw new Error("API_KEY_NOT_FOUND_OR_INVALID");
    }

    if ((isRateLimit || isQuotaExhausted) && retries > 0) {
      console.warn(`Rate limit or quota reached. Retrying in ${delay}ms... (${retries} attempts left)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return callWithRetry(fn, retries - 1, delay * 1.5);
    }

    if (isQuotaExhausted) {
      throw new Error("QUOTA_EXHAUSTED");
    }

    throw error;
  }
}

const analyzeWithModel = async (input: MatchInput, model: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Perform an advanced AI prediction for the upcoming IPL match: ${input.team1} vs ${input.team2} at ${input.venue}.
    
    CRITICAL: You are an elite AI sports analyst. Your output must be a PREDICTION based on your analysis of current form and historical data.
    
    Include:
    1. Winning Probabilities.
    2. Predicted 1st innings score range.
    3. Toss analysis: Historical toss win rate for both captains and venue correlation.
    4. Head-to-head record: Provide a comprehensive history of ALL available recent encounters (at least 15 matches if possible). For each encounter, return: year, winner, margin, tossWinner, actual scoreline (e.g. "MI 180/7 vs CSK 182/3"), and venue.
    5. Recent Form: Last 5 matches for both teams.
    6. Expected Playing XI and Match MVP.
    7. Tactical Blueprint: Specific analysis of Powerplay, Middle, and Death overs.
    8. Match Simulation: A set of commentary events describing the likely flow of the game.

    Use Google Search grounding to ensure historical scores and recent form (2024/2025) are accurate.
  `;

  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scoreRange: {
              type: Type.OBJECT,
              properties: { min: { type: Type.NUMBER }, max: { type: Type.NUMBER } },
              required: ["min", "max"]
            },
            predictedScore: { type: Type.NUMBER },
            tossAdvantagePercentage: { type: Type.NUMBER },
            tossWinAverage: {
              type: Type.OBJECT,
              properties: {
                team1: { type: Type.NUMBER },
                team2: { type: Type.NUMBER }
              },
              required: ["team1", "team2"]
            },
            manOfTheMatch: {
              type: Type.OBJECT,
              properties: { name: { type: Type.STRING }, predictionReason: { type: Type.STRING } },
              required: ["name", "predictionReason"]
            },
            playerRunPredictions: {
              type: Type.OBJECT,
              properties: {
                team1: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, runs: { type: Type.NUMBER }, balls: { type: Type.NUMBER } } } },
                team2: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, runs: { type: Type.NUMBER }, balls: { type: Type.NUMBER } } } }
              }
            },
            playerWicketPredictions: {
              type: Type.OBJECT,
              properties: {
                team1: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, wickets: { type: Type.NUMBER }, economy: { type: Type.NUMBER } } } },
                team2: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, wickets: { type: Type.NUMBER }, economy: { type: Type.NUMBER } } } }
              }
            },
            winProbability: {
              type: Type.OBJECT,
              properties: { team1: { type: Type.NUMBER }, team2: { type: Type.NUMBER } }
            },
            matchAnalysis: {
              type: Type.OBJECT,
              properties: { powerplay: { type: Type.STRING }, middleOvers: { type: Type.STRING }, deathOvers: { type: Type.STRING }, dewFactor: { type: Type.STRING } }
            },
            recentForm: {
              type: Type.OBJECT,
              properties: {
                team1: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { opponent: { type: Type.STRING }, result: { type: Type.STRING }, score: { type: Type.STRING }, date: { type: Type.STRING } } } },
                team2: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { opponent: { type: Type.STRING }, result: { type: Type.STRING }, score: { type: Type.STRING }, date: { type: Type.STRING } } } }
              }
            },
            keyPlayers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  role: { type: Type.STRING },
                  fantasyPotential: { type: Type.STRING },
                  fantasyRating: { type: Type.NUMBER },
                  stats: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.STRING }, trend: { type: Type.ARRAY, items: { type: Type.NUMBER } } } } }
                }
              }
            },
            expectedXI: {
              type: Type.OBJECT,
              properties: { team1: { type: Type.ARRAY, items: { type: Type.STRING } }, team2: { type: Type.ARRAY, items: { type: Type.STRING } } }
            },
            commentary: {
              type: Type.ARRAY,
              items: { type: Type.OBJECT, properties: { over: { type: Type.STRING }, event: { type: Type.STRING }, description: { type: Type.STRING } } }
            },
            verdict: { type: Type.STRING },
            headToHead: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                totalMatches: { type: Type.NUMBER },
                team1Wins: { type: Type.NUMBER },
                team2Wins: { type: Type.NUMBER },
                noResult: { type: Type.NUMBER },
                recentEncounters: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { year: { type: Type.NUMBER }, winner: { type: Type.STRING }, margin: { type: Type.STRING }, tossWinner: { type: Type.STRING }, score: { type: Type.STRING }, venue: { type: Type.STRING } } } }
              }
            }
          },
          required: [
            "scoreRange", "predictedScore", "tossAdvantagePercentage", "tossWinAverage", 
            "manOfTheMatch", "playerRunPredictions", "playerWicketPredictions", 
            "winProbability", "matchAnalysis", "recentForm", "keyPlayers", "expectedXI", 
            "commentary", "verdict", "headToHead"
          ]
        },
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });
    return JSON.parse(response.text);
  });
};

export const getUpcomingMatch = async (): Promise<{team1: string, team2: string, venue: string}> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const today = new Date().toDateString();
  
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Find the IPL match scheduled for today (${today}) or the next upcoming match. Return the full names of the two teams and the venue stadium name in JSON format.`,
      config: {
        tools: [{googleSearch: {}}],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            team1: { type: Type.STRING },
            team2: { type: Type.STRING },
            venue: { type: Type.STRING }
          },
          required: ["team1", "team2", "venue"]
        }
      }
    });
    return JSON.parse(response.text);
  });
};

export const analyzeMatch = async (input: MatchInput): Promise<AnalysisResult> => {
  try {
    return await analyzeWithModel(input, "gemini-3-pro-preview");
  } catch (err: any) {
    if (err.message === "QUOTA_EXHAUSTED") {
      console.warn("Pro quota reached. Falling back to Flash model...");
      return await analyzeWithModel(input, "gemini-3-flash-preview");
    }
    throw err;
  }
};
