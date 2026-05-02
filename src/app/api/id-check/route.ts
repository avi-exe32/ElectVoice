import { genAI } from "@/lib/gemini";
import { NextResponse } from "next/server";



export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { imageBase64, mimeType } = body;

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Strip the data:image/...;base64, prefix if it exists
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-pro-preview",
    });

    const prompt = `You are an expert ID verification assistant. Analyze the provided image of an identification card (e.g., Driver's License, State ID).
    
    Extract the following information and return it strictly as a JSON object:
    {
      "idType": "The type of ID (e.g., 'Driver License', 'State ID', 'Passport', 'Unknown')",
      "state": "The state or country the ID is from",
      "dob": "Date of Birth (MM/DD/YYYY)",
      "age": Calculate the approximate age based on the DOB compared to the year 2024 (integer),
      "isEligibleToVote": true if the age is 18 or older and it appears to be a valid US state ID/License, false otherwise,
      "reason": "A short 1-sentence explanation of why they are or aren't eligible based purely on the ID details (e.g. 'Must be 18 years or older')."
    }
    
    Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object. If the image is clearly not an ID, set isEligibleToVote to false and explain in the reason.`;

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType || "image/jpeg"
              }
            }
          ]
        }
      ],
      generationConfig: { responseMimeType: "application/json" }
    });
    
    let text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Failed to parse JSON");
    
    const data = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ result: data });

  } catch (error) {
    console.error('ID Check API Error:', error);
    return NextResponse.json(
      { error: "Failed to analyze ID" },
      { status: 500 }
    );
  }
}
