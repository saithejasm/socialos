import { GoogleGenerativeAI } from '@google/generative-ai';
import { readFileSync } from 'fs';

// Manually parse .env since we're running outside Vite
const env = readFileSync('.env', 'utf-8');
const apiKey = env.match(/VITE_GEMINI_API_KEY=(.+)/)?.[1]?.trim();

if (!apiKey || apiKey.includes('DUMMY')) {
    console.error('❌ No real API key found in .env');
    process.exit(1);
}

console.log(`🔑 API key found: ${apiKey.slice(0, 10)}...`);
console.log('📡 Sending test request to Gemini 1.5 Flash...\n');

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

try {
    const result = await model.generateContent('Say "Gemini API is working!" and nothing else.');
    const text = result.response.text();
    console.log('✅ Response received:');
    console.log(`   "${text.trim()}"`);
    console.log('\n🎉 Gemini integration is working correctly!');
} catch (err) {
    console.error('❌ API call failed:', err.message);
    process.exit(1);
}
