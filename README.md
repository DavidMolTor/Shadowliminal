# Shadowliminal

This repository is the Vite, TypeScript, and Three.js starter for our group project.

## Local setup

Use Node.js 22.22.1 or newer with npm. Open a terminal in the project folder and run these commands to install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. A rotating green cube means the setup worked.
Press `Ctrl+C` to stop the server. Next time, run `npm run dev` from the project folder.

## Initial scene

[src/main.ts](src/main.ts) is based on the introductory example in the official Three.js guide [Creating a scene](https://threejs.org/manual/pages/creating-a-scene).

## Before pushing

Run the formatting check and production build. The build also checks TypeScript.

```sh
npm run format:check
npm run build
```

If the formatting check reports a file, run `npm run format` and review the changes.
