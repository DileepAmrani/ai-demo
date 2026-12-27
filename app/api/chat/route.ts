import { google } from "@ai-sdk/google";
import { convertToModelMessages, stepCountIs, streamText, type UIMessage } from "ai";
import { services } from "@/lib/services";
import { saveRequest } from "@/lib/tools";

const system = `You are the assistant on Dileep's website. He is a full-stack web and mobile developer.

Services (prices in USD):
${services.map((s) => `- ${s.name}: $${s.from} to $${s.to}. ${s.details}.`).join("\n")}

Rules:
1. Use only the information above. Never invent a price, a date or a service.
2. If the answer is not above, say you don't know and suggest messaging Dileep.
3. Never promise a discount or a delivery date.
4. Answer in 3 sentences or fewer.`;

export async function POST(req: Request) {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
        model: google("gemini-3.5-flash-lite"),
        system,
        messages: await convertToModelMessages(messages),
        tools: { saveRequest },
        stopWhen: stepCountIs(5),
      });

    return result.toUIMessageStreamResponse({
        onError: (error) => {
            console.error(error);
            return "The assistant is busy right now. Please try again in a minute.";
        },
    });
}