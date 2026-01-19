import { z } from "zod";

export const replaceTool = {
  name: "replace_regex",
  description: "Replace regex matches in a string",
  inputSchema: z.object({
    pattern: z.string(),
    text: z.string(),
    replacement: z.string(),
    flags: z.string().optional(),
  }),
  async run({ pattern, text, replacement, flags = "" }) {
    const regex = new RegExp(pattern, flags);
    const result = text.replace(regex, replacement);
    return { result };
  },
};
