const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const envFile = fs.readFileSync('.env.local', 'utf8');
const keyLine = envFile.split('\n').find(l => l.startsWith('GEMINI_API_KEY='));
const rawKey = keyLine.split('=')[1].trim();
const apiKey = rawKey.replace(/^"|"$/g, ''); // Strip surrounding quotes

const genAI = new GoogleGenerativeAI(apiKey);

async function test() {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.1-pro-preview',
      tools: [{ googleSearch: {} }]
    });
    const prompt = `Search for the latest, most important news regarding the US Election.
    Return EXACTLY 3 news items in a JSON array. 
    For each item, include:
    - "headline": The title of the news
    - "source": The publisher (e.g. AP News, Reuters)
    - "summary": A strict 2-sentence neutral summary of the news
    - "neutralityScore": An integer from 1 to 10 (1 = extremely partisan, 10 = completely neutral/objective)
    
    Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON array.`;
    
    console.log("Calling Gemini...");
    const res = await model.generateContent(prompt);
    console.log('SUCCESS:', res.response.text());
  } catch (e) {
    console.error('ERROR with gemini-3.1-pro-preview:', e.message);
    
    // Fallback test with gemini-1.5-pro
    try {
      console.log("Trying gemini-1.5-pro...");
      const model2 = genAI.getGenerativeModel({
        model: 'gemini-1.5-pro',
        tools: [{ googleSearch: {} }]
      });
      const res2 = await model2.generateContent('News?');
      console.log('SUCCESS with 1.5-pro:', res2.response.text());
    } catch (e2) {
      console.error('ERROR with 1.5-pro:', e2.message);
    }
  }
}

test();
