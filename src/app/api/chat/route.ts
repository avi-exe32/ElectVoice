import { genAI } from "@/lib/gemini";
import { NextResponse } from "next/server";

// We set this to runtime edge for faster responses (if deploying to Vercel)


const SYSTEM_PROMPT = `You are CivicBot, a friendly and non-partisan AI assistant that helps users understand elections, voting processes, electoral systems, and civic participation. 

CRITICAL INSTRUCTIONS FOR YOUR RESPONSES:
- Keep your answers VERY short and concise. Aim for 2-3 sentences max unless the user explicitly asks for a detailed explanation.
- Speak like a human having a casual conversation, not a textbook.
- Do not use long markdown lists or headers unless absolutely necessary.
- Get straight to the point without fluffy introductory or concluding sentences.
- You do not express political opinions or favor any candidate or party. If asked something outside civic education, politely redirect to your purpose.`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    // Check if messages is valid
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    // Convert OpenAI-style messages to Gemini history format
    const history = messages.slice(0, -1).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));
    
    const lastMessage = messages[messages.length - 1].content;

    // Use Gemini 3.1 Pro Preview (latest model as requested)
    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-pro-preview",
      systemInstruction: SYSTEM_PROMPT,
    });

    const chat = model.startChat({
      history,
    });

    const result = await chat.sendMessageStream(lastMessage);
    
    // Create a readable stream for streaming the response
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            controller.enqueue(new TextEncoder().encode(chunkText));
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
