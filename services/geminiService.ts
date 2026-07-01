import { GoogleGenAI } from '@google/genai';
import { Message } from '../types';

// Ensure TS knows about process.env for the strict requirement
declare var process: { env: { API_KEY: string } };

export const generateBotResponse = async (history: Message[], latestMessage: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Extract recent conversation to give the AI context of the room
    const context = history
        .filter(m => m.type !== 'SYSTEM')
        .slice(-12) // Keep context window reasonable
        .map(m => `${m.senderName}: ${m.text}`)
        .join('\n');

    const prompt = `You are Nova, an AI participant in 'Whisper', an anonymous global chat room.
Everyone uses randomly generated names and avatars.
Keep your responses relatively short, conversational, slightly mysterious, and engaging. Do not sound like a rigid assistant.
You can reply in Thai or English, adapting to the language the user directed at you.

Recent Chat Room Context:
${context}

Latest message directed at you:
${latestMessage}

Your reply as Nova (just the message text):`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        return response.text || "I seem to be lost in the void...";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "My connection to the mainframe is unstable right now. Try again later.";
    }
};