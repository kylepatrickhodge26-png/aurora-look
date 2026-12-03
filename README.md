# Aurora look

A full visual overhaul for Claude in the desktop and mobile apps.

## Install

At the prompt of a terminal session:

```
/plugin install aurora-look --marketplace kylepatrickhodge26-png/aurora-look
```

Answer `y` to add the marketplace, then press Enter to pick the user scope, so the look loads in every session you start after.

From a shell:

```bash
claude plugin install aurora-look --marketplace kylepatrickhodge26-png/aurora-look
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `kylepatrickhodge26-png/aurora-look`, then Add plugin.

## What it changes

- **Backdrop:** an animated northern-lights sky with drifting green, cyan and violet ribbons, twinkling stars, a crescent moon, an occasional shooting star and a ridge of hills. In light mode it becomes a pastel dawn.
- **Palette:** deep indigo night surfaces with a teal accent in dark mode and soft blue-white surfaces in light mode. Code uses the Nord highlighting theme in dark mode.
- **Messages:** your messages sit in indigo speech bubbles with a teal border. Claude's replies sit in dark glass cards. Tool calls show as rounded rows in the code font.
- **Sound (optional):** quiet polar wind, a low hum and the odd far-off chime, plus soft cues when you send, when Claude finishes or asks something, and on errors. Turn it on with the speaker button in the desktop app's title bar.

Files: `hooks/register.tsx` sets the look, `hooks/scene.js` is the backdrop SVG, and `hooks/make-colors.js` is the design system's palette builder. Don't edit `make-colors.js`.

The terminal and editors don't draw themes, so this mod changes nothing there.
