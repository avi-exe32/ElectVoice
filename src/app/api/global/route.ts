import { genAI } from "@/lib/gemini";
import { NextResponse } from "next/server";



export async function POST(req: Request) {
  try {
    const { country } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-pro-preview",
    });

    const prompt = `Compare the voting and electoral system of ${country} with the United States. 
    Cover: system type, voting age, whether voting is compulsory, how leaders are elected, and one surprising fact. 
    
    Format as EXACTLY THIS JSON STRUCTURE: 
    {
      "systemType": { "us": "...", "other": "..." },
      "votingAge": { "us": "...", "other": "..." },
      "compulsory": { "us": "...", "other": "..." },
      "electionProcess": { "us": "...", "other": "..." },
      "surprisingFact": { "us": "...", "other": "..." },
      "comparisonSummary": "A 3-sentence balanced, non-partisan analysis of which system is more representative and why."
    }
    
    Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON string.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    const data = JSON.parse(text);
    return NextResponse.json({ data });

  } catch (error) {
    console.error('Global API Error:', error);
    return NextResponse.json(
      { error: "Failed to fetch comparison" },
      { status: 500 }
    );
  }
}
