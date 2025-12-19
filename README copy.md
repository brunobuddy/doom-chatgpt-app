# DOOM for ChatGPT

Play the classic DOOM (1993) directly in ChatGPT! This MCP server brings the legendary first-person shooter to your AI conversations.

![DOOM](https://img.shields.io/badge/DOOM-1993-red?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

## Getting Started in ChatGPT

1. **Enable Developer Mode** in ChatGPT settings
2. **Create a new app** named "DOOM"
3. **Connect the MCP server** using your server URL (e.g., `http://localhost:3001/mcp`)
4. **Ask ChatGPT** to play DOOM - the game starts automatically!

## Controls

| Action | Key |
|--------|-----|
| Move Forward/Back | Arrow Up/Down |
| Turn Left/Right | Arrow Left/Right |
| Fire | Ctrl |
| Use / Open Doors | Space |
| Run | Shift |
| Select Weapon | 1-7 |
| Menu / Pause | Esc |

> **Tip:** Click on the game window to focus it before playing.

## Features

- Browser-based DOOM emulation directly in ChatGPT
- Auto-start gameplay - no clicks needed
- Clean, distraction-free interface
- Classic shareware DOOM included via js-dos
- Runs entirely in the browser using WebAssembly

## Technology Stack

**Backend:**
- Node.js + TypeScript
- Express.js
- MCP SDK (Model Context Protocol)
- Zod for validation

**Frontend:**
- TypeScript + Vite
- js-dos (DOSBox in the browser)
- HTML5 Canvas

## Setup

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Runs with nodemon for hot reload on file changes.

### Production

```bash
npm run build
npm start
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | Server port |

## How It Works

This project uses the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) to integrate with ChatGPT. When you ask to play DOOM:

1. ChatGPT calls the `playDoom` tool
2. The server returns an HTML widget with the game
3. js-dos loads and runs DOOM in a DOSBox emulator
4. The game starts automatically with a clean UI

## Credits

- [js-dos](https://js-dos.com/) - DOS emulator for the browser
- [id Software](https://www.idsoftware.com/) - Original DOOM creators

## Legal

DOOM shareware is freely distributable. The shareware version includes the first episode "Knee-Deep in the Dead."

If you enjoy the game, consider purchasing the full version to support the developers!

## License

MIT
