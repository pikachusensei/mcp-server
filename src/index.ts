import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { matchTool } from "./tools/match.ts";
import { replaceTool } from "./tools/replace.ts";
import { validateTool } from "./tools/validate.ts";

const server = new Server(
  {
    name: "regex-mcp-server",
    version: "1.0.0",
  },
  {
    tools: [
      matchTool,
      replaceTool,
      validateTool,
    ],
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
