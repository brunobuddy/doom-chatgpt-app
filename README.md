<p align="center">
  <img src="assets/logo.png" alt="DOOM ChatGPT" width="200"/>
</p>

<h1 align="center">DOOM for ChatGPT</h1>

<p align="center">
  <strong>Play the legendary DOOM (1993) directly in your ChatGPT conversations</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License MIT"/>
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/MCP-Server-green" alt="MCP Server"/>
  <img src="https://img.shields.io/badge/ChatGPT-Ready-74aa9c?logo=openai&logoColor=white" alt="ChatGPT Ready"/>
</p>

<p align="center">
  <code>https://doom.manifest.build/mcp</code>
</p>

<p align="center">
  <img src="assets/doom-chatgpt-demo.gif" alt="DOOM running in ChatGPT" width="600"/>
</p>

---

## Use it in ChatGPT

1. Click on your name, then **Settings** → **Apps** → **Advanced settings** and enable developer mode
2. Go back, click **Create an app**, name it "Doom", paste the MCP server URL `https://doom.manifest.build/mcp`, select "No auth" and check the box
3. Start a new chat with `@Doom` and rip and tear!

This fun experiment was made by the [Manifest](https://manifest.build) team — reach out if you'd like your app in ChatGPT too.

---

## Screenshot

<p align="center">
  <img src="assets/screenshot-doom-chatgpt.png" alt="DOOM gameplay in ChatGPT" width="500"/>
</p>

---

## Controls

<table align="center">
  <tr>
    <th>Key</th>
    <th>Action</th>
  </tr>
  <tr>
    <td align="center"><kbd>↑</kbd> <kbd>↓</kbd></td>
    <td>Move Forward / Backward</td>
  </tr>
  <tr>
    <td align="center"><kbd>←</kbd> <kbd>→</kbd></td>
    <td>Turn Left / Right</td>
  </tr>
  <tr>
    <td align="center"><kbd>Ctrl</kbd></td>
    <td>Fire</td>
  </tr>
  <tr>
    <td align="center"><kbd>Space</kbd></td>
    <td>Use / Open Doors</td>
  </tr>
  <tr>
    <td align="center"><kbd>Shift</kbd></td>
    <td>Run</td>
  </tr>
  <tr>
    <td align="center"><kbd>1</kbd> - <kbd>7</kbd></td>
    <td>Select Weapon</td>
  </tr>
  <tr>
    <td align="center"><kbd>Esc</kbd></td>
    <td>Menu / Pause</td>
  </tr>
</table>

---

## Disclaimer

> **Note:** This runs the freely distributable DOOM shareware version, which includes the first episode "Knee-Deep in the Dead." If you enjoy the game, consider purchasing the full version to support id Software!

---

## Installation

```bash
npm install
```

---

## Usage

### Development

```bash
npm run dev
```

> Starts the server with hot reload using nodemon.

### Production

```bash
npm run build
npm start
```

### Configuration

Set the `PORT` environment variable to customize the server port (defaults to 3001):

```bash
PORT=8080 npm start
```

---

## Tech Stack

<table>
  <tr>
    <td><strong>Backend</strong></td>
    <td>Node.js • TypeScript • Express • MCP SDK • Zod</td>
  </tr>
  <tr>
    <td><strong>Frontend</strong></td>
    <td>TypeScript • Vite • js-dos • HTML5 Canvas</td>
  </tr>
</table>

---

## Credits

Built with [js-dos](https://js-dos.com/) (DOSBox in the browser) and inspired by [id Software](https://www.idsoftware.com/)'s legendary creation.

---

## License

MIT
