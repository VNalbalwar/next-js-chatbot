import { GoogleGenerativeAI } from "@google/generative-ai";
import { StreamingTextResponse, GoogleGenerativeAIStream } from "ai";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });

  // Convert messages to Gemini format
  const lastMessage = messages[messages.length - 1];
  const prompt = lastMessage.content;

  const result = await model.generateContentStream(prompt);
  const stream = GoogleGenerativeAIStream(result);

  return new StreamingTextResponse(stream);
}
