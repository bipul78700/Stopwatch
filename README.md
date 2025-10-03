## Stopwatch Web Application

An interactive, accessible stopwatch with start, pause, reset, and lap tracking.

### Files
- `index.html`: Markup and a tiny inline fallback style
- `style.css`: Main styles
- `script.js`: Stopwatch logic and interactions

### Features
- High-precision timing using `performance.now()` and `requestAnimationFrame`
- Start, Pause/Resume, Reset
- Lap capture with per-lap delta and total elapsed time
- Keyboard shortcuts: Space (start/pause), L (lap), R (reset)
- Accessible status updates via `aria-live` regions

### Run locally
No build needed. Just open `index.html` in any modern browser.

On Windows PowerShell:
```powershell
Start-Process .\index.html
```

Or use a simple HTTP server (optional):
```powershell
python -m http.server 8080
# then open http://localhost:8080/
```


