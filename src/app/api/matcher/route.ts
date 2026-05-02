import { genAI } from "@/lib/gemini";
import { NextResponse } from "next/server";



export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { answers } = body; // Array of { question, answer }

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-pro-preview",
    });

    const prompt = `Based on the following policy answers, analyze the user's political alignment in the context of US politics.
    Answers: ${JSON.stringify(answers)}
    
    Return the analysis as a strict JSON object with the following schema:
    {
      "alignmentTitle": "A short, engaging title (e.g., 'Progressive Trailblazer', 'Moderate Pragmatist', 'Conservative Traditionalist')",
      "summary": "A 3-sentence summary of their political philosophy.",
      "keyIssues": ["Top issue 1", "Top issue 2", "Top issue 3"],
      "colorGradient": "A valid tailwind from/to gradient class string (e.g. 'from-blue-500 to-indigo-600' or 'from-red-500 to-orange-600' or 'from-purple-500 to-pink-500')"
    }
    
    Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    });
    
    let text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Failed to parse JSON");
    
    const data = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ result: data });

  } catch (error) {
    console.error('Matcher API Error:', error);
    return NextResponse.json(
      { error: "Failed to generate alignment" },
      { status: 500 }
    );
  }
}
