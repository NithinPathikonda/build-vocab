# Hologram

`assets/hologram.js` draws the page on a 2D canvas and does its own 3D math, so it needs no library.

## Views

View | What moves | Opened by
---|---|---
All | Fields rest on a sphere, and linked fields sit near each other | Start, or Escape
Term | The term goes to the center and its connections form a ring | A light or a search result
Blueprint | Each stage becomes a ring in a stack | A blueprint button
Path | The steps between two terms form a chain | Trace to another term

Every term has a current position and a target. A view only sets targets, and each frame moves the lights part of the way there. That's what makes them fly.

## Tracing

The path between two terms uses Dijkstra's algorithm. A written connection costs 1. Going through a shared section costs 1.8, and through a shared field costs more, so real connections win when they exist.

## Links to a view

The address keeps the open view, such as `#build-online-store` or `#t-business-startup-churn`.

## Keep in mind

- People who turn on reduced motion get no spinning and no flying.
- The panel and search work with a keyboard. The canvas is hidden from screen readers, and `list.html` has the same terms as plain text.
- Text on the canvas skips any label that would overlap another.
