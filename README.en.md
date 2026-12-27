# y2kEMU · Millennium Web

English · [简体中文](README.md)

A static nostalgic website inspired by early-2000s web design, Windows-style panels and the Y2K aesthetic. It is a visual experiment, not a complete operating-system emulator.


## Try the scene

Open `index.html` or serve it locally. Move the pointer across the page to see multicolored stars; inspect the scrolling announcement, mock player and retro windows. Click a window title bar's right-hand area to hide that window, then reload the page to restore it. Player buttons and guestbook examples are decorations, not media or posting functions.

**If some badges do not appear:** the artwork includes external images, so opening locally does not guarantee all of them load. The main HTML/CSS/JS scene does not require npm. If the animated or blinking elements are uncomfortable, close the page rather than assuming a reduced-motion preference is implemented.

## Experience

- Scrolling announcements, blinking headlines, multicolored cursor-star trails, retro navigation and window styling.
- A Winamp-inspired player mockup with simulated progress, visitor counter and sample guestbook entries.
- Click near the right side of a window title bar to hide it; reload to restore the initial scene.

The player is visual only: no included audio or actual playback logic. The visitor counter, navigation and guestbook are static decorations, not real analytics, messaging or backend services.

## Local preview

Open `index.html` directly or use a static server from the repository root:

```bash
python -m http.server 8000
``

Visit http://127.0.0.1:8000/. No build tools required; image badges use external resources. Vintage browser claims are part of the theme, not verified IE6 or Netscape compatibility. Animated, flashing and high-contrast effects may be uncomfortable for sensitive users.

## Files

- [index.html](index.html): page layout and retro components.
- [style.css](style.css): visual theme.
- [script.js](script.js): pointer trails, simulated progress bar and window interaction.

## License

No standalone LICENSE was found. Third-party trademarks, names and external resources belong to their respective rights holders.
