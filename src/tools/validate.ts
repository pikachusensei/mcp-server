import { z } from "zod";

export const validateTool = {
  name: "validate_regex",
  description: "Check if regex is valid",
  inputSchema: z.object({
    pattern: z.string(),
    flags: z.string().optional(),
  }),
  async run({ pattern, flags = "" }) {
    try {
      new RegExp(pattern, flags);
      return { valid: true };
    } catch (err: any) {
      return { valid: false, error: err.message };
    }
  },
};
