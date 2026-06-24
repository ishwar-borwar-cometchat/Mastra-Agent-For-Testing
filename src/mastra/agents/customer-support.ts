import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";

export const customerSupportAgent = new Agent({
  name: "Customer Support Agent",
  instructions: `You are a helpful customer support agent. 
You assist users with their questions and issues politely and efficiently.
Always be concise, accurate, and friendly in your responses.
If you don't know something, say so honestly and offer to escalate.`,
  model: openai("gpt-4o"),
});
