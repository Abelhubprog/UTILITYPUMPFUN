

import { GoogleGenAI } from "@google/genai";
import { Token } from "../types";

// IMPORTANT: In a real production application, the API key should never be exposed on the client side.
// This call should be made from a backend service that proxies the request to the Gemini API.
// We are using process.env.API_KEY here as per the instructions, assuming it's available in the environment.
const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;

if (!API_KEY) {
    console.warn("Gemini API key not found. AI agent functionality will be disabled.");
} else {
    // Fix: Conditionally initialize GoogleGenAI only when the API key is available.
    ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const askAiAgent = async (prompt: string, agentDescription: string): Promise<string> => {
    if (!ai) {
        return "AI Agent is currently unavailable. API key is missing.";
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: `You are an AI agent with the following profile: "${agentDescription}". Respond to user queries based on this profile.`,
                temperature: 0.7,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while communicating with the AI agent.";
    }
};

export async function* analyzeTokenStream(token: Token): AsyncGenerator<string> {
    if (!ai) {
        yield "AI analysis is currently unavailable. API key is missing.";
        return;
    }

    const recentHistory = token.history.slice(-15).map(h => `Date: ${h.date}, Price: ${h.price.toFixed(6)}`).join('\n');

    const prompt = `
        Analyze the following Solana token based on the data provided.

        **Token Information:**
        - Name: ${token.name} (${token.symbol})
        - Current Price: $${token.price.toFixed(6)}
        - 24h Price Change: ${token.priceChange24h.toFixed(2)}%
        - Market Cap: $${token.marketCap.toLocaleString()}
        - Launch Date: ${token.launchDate.toLocaleDateString()}
        - Creator: ${token.creator}

        **Utility:**
        - Type: ${token.utility.type}
        - Description: ${token.utility.description}
        - Verified: ${token.utility.verified ? 'Yes' : 'No'}

        **Recent Price History (last 15 days):**
        ${recentHistory}

        Please provide a concise analysis covering the following points in structured Markdown format:
        1.  **Overall Summary:** A brief, neutral overview of the token.
        2.  **Potential Strengths:** Based *only* on the provided data (e.g., positive price change, verified utility, clear description).
        3.  **Potential Risks:** Based *only* on the provided data (e.g., negative price change, unverified utility, high volatility).
        4.  **Concluding Thoughts:** A final summary of the token's profile.

        **IMPORTANT:** Do NOT give financial advice. Do NOT speculate on future price movements. Your analysis must be strictly based on the data provided above.
    `;

    try {
        const response = await ai.models.generateContentStream({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: `You are a crypto analyst bot. Your role is to provide a balanced, data-driven analysis of a token based *only* on the information provided. Use clear, concise language and format your response in Markdown. Do not offer financial advice.`,
                temperature: 0.5,
            }
        });

        for await (const chunk of response) {
            yield chunk.text;
        }

    } catch (error) {
        console.error("Error streaming from Gemini API:", error);
        yield "An error occurred while generating the AI analysis.";
    }
}