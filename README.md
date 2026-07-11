# EF2 Relic Tracker Plugin

A read-only helper for tracking Relics in Endless Frontier 2. It adds a small overlay panel that shows which relics you own, and provides suggestions for relic presets based on what you have available.

This plugin requires the [EF2 Browser Runtime](https://github.com/Rokhanhh/EF2-Browser-Runtime).

## What it does

- Shows a live list of owned relics.
- Allows the list of owned relics to be downloaded.
- Provides list of suggested relic presets. (TODO: Not done yet)
- Runs entirely as a read-only helper and does not alter game state.

## Installation

The EF2 Browser Runtime loads plugins from a plugins folder.

1. Download this repository as a ZIP from GitHub and extract it.
2. Inside the extracted folder, you should see a plugin folder with a file named plugin.json.
3. Move that folder into your EF2 Browser Runtime plugins directory and rename the folder to relic-tracker.

The final layout should look like this:

```text
.../EF2-Browser-Runtime/plugins/relic-tracker/plugin.json
.../EF2-Browser-Runtime/plugins/relic-tracker/ (and the rest of the plugin files)
```

4. Restart the runtime. The Relic Tracker panel should appear with the current relic data.

## Usage

Once installed:

- Open the game.
- The panel will populate with the current relic information.

## Repository layout

| Path | Purpose |
|------|---------|
| plugin.json, plugin.js | Runtime plugin entry points |
| index.js, overlay.js, window.js | Overlay UI, state handling, and window behavior |
| style.js, storage.js, utils.js | Shared styling, storage, and utility helpers |

## Notes

- The plugin reads data that is already available to the browser runtime and presents it in a more useful format.

## Attribution

- The EF2 Browser Runtime is a separate project by Rokhan: https://github.com/Rokhanhh/EF2-Browser-Runtime
- Endless Frontier 2 and its assets remain the property of the publisher.
- This plugin is original code written for personal use and local analysis.
