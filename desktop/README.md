# Phase Study Simulator

A desktop app for testing the ensemble without a room full of phones. It shows the conductor and a grid of simulated phones in one window. Each simulated phone joins the room like a real one, and you can send each one to its own speaker or audio channel.

## Running it

You need [Node.js](https://nodejs.org) 20 or later.

```bash
cd desktop
npm install
npm start
```

## Using it

1. Serve the site and open a Cloudflare tunnel to it (see the main [README](../README.md)).
2. Paste the tunnel link into **Server link** and press **Load**. The conductor appears on the right and the simulated phones join.
   - To join a room that already exists, add `?room=ABCD` to the link.
   - Real phones can join the same room from the conductor's QR code.
   - Press **New room** to generate a fresh room code on the loaded server. The conductor and simulator clients move to it; press **Save** if you want to keep this room in a named setup.
3. Set the number of phones with **− / +**.
4. Use the menu on each card to choose where that phone plays: stereo on an output, or a single channel.
5. Press **Save** to store the server link, room, client count, and output routing under a name. Use **View saved** to load one later.
6. Start the piece from the conductor, or press **Space**.

On each card:

| | |
|---|---|
| **S** | Solo this phone. Ctrl-click (⌘-click on Mac) to solo several |
| **M** | Mute this phone |
| **♪** | Play a test tone on its output |
| **⧉** / **↻** / **×** | Show its page / reload it / remove it |

Solo and mute only change what you hear. Every phone keeps playing in time.

The app starts with no server link and zero clients each time it opens. Named
setups are stored in Electron's user-data folder and can be loaded with
**View saved**. A setup stores its server link and room, client count, and each
client's output routing; it does not store audio files. The audio must remain
available from the linked server. Solo and mute are cleared when a setup is
loaded, and playback is not automatically resumed.

## Testing

```bash
npm run smoke -- --link=http://localhost:8080
```

## Building the app

```bash
npm run dist
```

This builds a portable `.exe` on Windows or a `.dmg` on macOS, in `dist/`. Each platform has to build its own.
