import { z } from "zod";

export const matchTool = {
  name: "match_regex",
  description: "Find regex matches in a string",
  inputSchema: z.object({
    pattern: z.string(),
    text: z.string(),
    flags: z.string().optional(),
  }),
  async run({ pattern, text, flags = "" }) {
    const regex = new RegExp(pattern, flags);
    const matches = [...text.matchAll(regex)].map(m => m[0]);
    return { matches };
  },
};
