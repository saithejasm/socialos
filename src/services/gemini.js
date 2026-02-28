import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export function getModel(systemInstruction) {
    return genAI.getGenerativeModel({
        model: 'gemini-flash-latest',
        systemInstruction,
    });
}

export async function generateText(systemInstruction, userPrompt) {
    const model = getModel(systemInstruction);
    const result = await model.generateContent(userPrompt);
    return result.response.text();
}

export function startChat(systemInstruction, history = []) {
    const model = getModel(systemInstruction);
    return model.startChat({ history });
}
