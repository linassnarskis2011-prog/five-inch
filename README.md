# Five Inch

An FPV racing simulator for 5-inch quads, for Windows and Linux, flown with an RC radio over USB.

This is where installed copies of the sim get their updates. The sim looks here when it opens and loads the newest version by itself.

- `latest.json` says which version is the newest
- `five-inch-<version>.html` is the sim itself
- `tracks/` holds the tracks that everyone gets. When a file there is added or removed, `.github/workflows/tracks.yml` runs `tools/add-tracks.js`, which puts the tracks into `sim.html` and makes the next version
