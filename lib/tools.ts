import { tool } from "ai";
import { appendFile } from "node:fs/promises";
import { z } from "zod";

export const saveRequest = tool({
  description:
    "Save a client's project request. Use it only after the client has given their name, their project and their budget.",
  inputSchema: z.object({
    name: z.string().describe("The client's name"),
    project: z.string().describe("What they want to build"),
    budget: z.number().describe("Their budget in USD"),
  }),
  execute: async ({ name, project, budget }) => {
    const row = { name, project, budget, date: new Date().toISOString() };
    await appendFile("requests.jsonl", JSON.stringify(row) + "\n");
    return { saved: true };
  },
});