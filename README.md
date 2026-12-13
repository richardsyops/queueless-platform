QueueLess is an independent virtual ticket and service kiosk prototype built with HTML, CSS and vanilla JavaScript.

## Run
Open `index.html`, or run `python3 -m http.server 8000` from the project folder. The Lab Switcher routes back to the December Projects Hub locally and on GitHub Pages; adjust `LAB_CONFIG` at the top of `js/app.js` if hosting paths change.

## Features
- Four service selectors with illustrative wait estimates and queue sizes.
- Join a virtual queue, view a tactile ticket, track people ahead and watch a 45-second simulated countdown.
- Queue position advances automatically in the demo; manual next-call and leave-queue controls are also available.
- Kiosk now-serving display and completed-ticket counter update with the simulation.
- Persistent light/dark theme, responsive layout, custom ticket SVG favicon, keyboard focus states and reduced-motion support.

## Data boundary
Tickets, countdowns, wait estimates and calls are simulated in the current browser. This prototype is not connected to a real kiosk, service desk or live queue system.
