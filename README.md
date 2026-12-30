# Whizbee Frontend Assignment: 10,000 Moving Vessels

A map that shows 10,000 simulated vessels moving across the oceans. Built with React, TypeScript, Vite and OpenLayers (through `react-openlayers`).

## Features

- Generates 10,000 vessels with random data
- Shows each vessel as an arrow pointing in its heading
- Moves vessels every second using their speed and course
- Shows a vessel's details when you click it, updated as it moves
- Supports panning and zooming while vessels move

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Project structure

| File | What it does |
|---|---|
| `src/data/generateVessels.ts` | Creates the random vessel data |
| `src/utils/vessels.ts` | Puts vessels on a map layer and moves them |
| `src/context/AppContext.tsx` | Creates the vessels once, runs the one-second timer and shares the data |
| `src/components/VesselDetails.tsx` | The details box for the clicked vessel |
| `src/App.tsx` | The heading and the map |

## How it works

1. `generateVessels` places vessels in open-ocean areas. About 85% are `underway` (5 to 25 knots). The rest are `anchored` or `moored` and do not move.
2. Every second, each moving vessel's latitude and longitude are recalculated from its speed (`sog`) and course (`cog`). One knot is one nautical mile per hour, and one nautical mile is 1/60 of a degree of latitude.
3. All vessels are drawn on a single vector layer and share 360 arrow styles (one per degree), which is lighter than one marker component per vessel.

## How to test

### 1. The map loads

You should see the heading, a world map and green arrows in the oceans.

### 2. Vessel details

Click an arrow. A box appears above it with the name, MMSI, position, speed, course, heading, status and time of the last update. Click empty water to close it.

### 3. Vessels are moving

**Using the details box (quickest):** click a vessel whose status is `underway`. Its latitude, longitude and "Updated" time change every second. For `anchored` or `moored` vessels they stay the same, which is expected.

**Watching the arrow:**

1. Pick an `underway` vessel.
2. Put the mouse pointer on its arrow and scroll to zoom in. Keep the pointer on the arrow as you go.
3. At around zoom level 16 or 17 (a few hundred metres across the screen), you can see it creep along. The details box moves with it. The map itself does not follow, so drag the map if the vessel leaves the screen.

The sea has no landmarks, so watch the arrow against the edge of the screen or your mouse pointer.

**Speeding it up:** real ships look still when zoomed out. In `src/utils/vessels.ts`, change:

```ts
const SPEED_UP = 100; // change to 500
```

Reload the page and zoom in a little. The movement is now easy to see. Set it back to `100` afterwards.

### 4. Smoothness

Drag and zoom the map while it is running. It should stay responsive.

## Other commands

| Command | What it does |
|---|---|
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build |
| `npm run lint` | Runs ESLint |
