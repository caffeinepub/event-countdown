# Analog Clock

## Current State
New project with no existing application files. A basic scaffold exists (Motoko backend stub, React frontend shell).

## Requested Changes (Diff)

### Add
- A full-screen analog clock component that displays the current local time
- Clock face with a circle, 12 hour number labels, and 60 tick marks (longer marks for hours)
- Three clock hands: hour, minute, second — all rotating in real time using `setInterval` or `requestAnimationFrame`
- Smooth second-hand motion (either tick or sweep)
- Centered layout on the page, works on both desktop and mobile

### Modify
- Replace the default frontend placeholder with the analog clock UI

### Remove
- Any default placeholder content

## Implementation Plan
1. Create an `AnalogClock` React component using SVG or Canvas to draw the clock face and hands
2. Use `useEffect` + `setInterval` (every 1 second) to update the time state
3. Calculate rotation angles for each hand based on current hours, minutes, seconds
4. Render hour numbers (1–12) and tick marks around the clock face
5. Mount the component centered on the page with a clean background
6. Ensure the layout is responsive for mobile and desktop
