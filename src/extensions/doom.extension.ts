import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from "zod"
import { readFileSync } from "node:fs"

export function renderHtml(): string {
  return readFileSync("./dist/web/doom-player/doom-player.html", "utf-8")
}

/**
 * Registers the DOOM Player extension with the MCP server.
 */
export function registerDoomExtension(server: McpServer): void {
  // Version for cache busting - increment when making UI changes
  const uiVersion = "v4"
  const resourceUri = `ui://doom-player.html?${uiVersion}`

  server.registerResource("doom-player", resourceUri, {}, async () => ({
    contents: [
      {
        uri: resourceUri,
        mimeType: "text/html+skybridge",
        text: renderHtml(),
        _meta: { "openai/widgetPrefersBorder": false }
      }
    ]
  }))

  server.registerTool(
    "playDoom",
    {
      title: "DOOM Player",
      description: `Play the classic DOOM game in an interactive browser-based player.

WHEN TO USE:
- When the user asks to play DOOM
- When the user wants to experience the classic FPS game`,
      inputSchema: z.object({}),
      _meta: {
        "openai/outputTemplate": resourceUri,
        "openai/toolInvocation/invoking": "Loading DOOM...",
        "openai/toolInvocation/invoked": "DOOM ready to play"
      }
    },
    async () => {
      console.log("DOOM player requested")

      const instructions = `DOOM is starting automatically!

**Controls:**
- **Arrow Keys**: Move / Turn
- **Ctrl**: Fire
- **Space**: Use / Open doors
- **Shift**: Run
- **1-7**: Select weapons
- **Esc**: Menu

Click on the game to focus, then play!`

      return {
        content: [
          {
            type: "text" as const,
            text: instructions
          }
        ],
        structuredContent: {}
      }
    }
  )
}
