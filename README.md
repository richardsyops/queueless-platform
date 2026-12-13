# QueueLess

A light-first virtual ticket and kiosk queue prototype.

## Run
Open `index.html`, or run `python3 -m http.server 8000` from the parent folder. The Lab Switcher routes to the sibling December Projects Hub locally and to `https://richardsyops.github.io/december-projects-hub/` on GitHub Pages. Adjust `LAB_CONFIG` at the top of `js/app.js` to change routing.

## Features
- Four service selectors with illustrative wait estimates and queue sizes.
- Join a virtual queue, view your ticket, simulate the next call or leave the queue.
- Kiosk now-serving display and completed-ticket counter update with the simulation.
- Persistent light/dark theme and active ticket in browser storage.
- Responsive layout, keyboard focus states and reduced-motion support.

## Data boundary
Queue activity, wait estimates and ticket calls are simulated in the current browser. This prototype is not connected to a real kiosk, service desk or live queue system.