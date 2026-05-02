import { genAI } from "@/lib/gemini";
import { NextResponse } from "next/server";



// Disable caching for this route so we always fetch fresh news when requested
export const fetchCache = 'force-no-store';

export async function GET() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-pro-preview",
      // @ts-ignore - Google Search Grounding tool
      tools: [{ googleSearch: {} }],
    });

    const prompt = `Search for the latest, most important news regarding the US Election.
    Return EXACTLY 3 news items in a JSON array. 
    For each item, include:
    - "headline": The title of the news
    - "source": The publisher (e.g. AP News, Reuters)
    - "summary": A strict 2-sentence neutral summary of the news
    - "neutralityScore": An integer from 1 to 10 (1 = extremely partisan, 10 = completely neutral/objective)
    
    Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON array.`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    });
    let text = result.response.text();
    
    // Clean up potential markdown and extract just the JSON array
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("Failed to parse JSON from response: " + text);
    }
    const newsData = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ news: newsData });

  } catch (error) {
    console.error('News API Error:', error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
}
