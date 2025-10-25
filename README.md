# 🔮 ARCANUX OS - A Mystical Operating System

A fully functional, pixel-art retro operating system built with vanilla JavaScript. ARCANUX OS combines fantasy aesthetics with real productivity tools, featuring day/night modes, an AI chatbot familiar, 13 applications, and extensive customization options.

## Features

### Core Components

- **Boot Screen** - Animated summoning circle with rotating runes
- **Mystical Desktop** - Floating sanctum with pixel-art icons and ambient animations
- **Spellbook** - Page-flipping book interface with magical knowledge
- **Grand Archive** - File browser styled as a magical library
- **Settings Panel** - Rune-themed toggles and orb sliders
- **Notification System** - Floating scroll-based notifications
- **Familiar Assistant** - Interactive owl companion that provides tips and guidance

### Technical Highlights

- **Pixel-Perfect Rendering** - 640×480 base resolution with 16px grid system
- **Canvas-Based Graphics** - WebGL rendering with disabled smoothing for crisp pixels
- **Limited Color Palette** - Dark purples/blues with bright golds/teals for retro feel
- **LocalStorage Persistence** - No database needed, all data stored locally
- **Responsive Scaling** - Automatically scales to fit modern displays
- **Ambient Animations** - Floating particles, rotating sigils, and subtle effects

## How to Run

1. Simply open `index.html` in a modern web browser
2. No build process or server required!
3. Works best in Chrome, Firefox, or Edge

## File Structure

```
ARCANUX OS/
├── index.html          # Main HTML structure
├── styles.css          # Pixel-art styling and animations
├── main.js             # Application entry point
├── utils.js            # Utility functions
├── renderer.js         # Canvas rendering engine
├── boot.js             # Boot screen logic
├── desktop.js          # Desktop and window management
├── spellbook.js        # Spellbook application
├── archive.js          # Archive/file browser
├── settings.js         # Settings panel
├── notifications.js    # Notification system
└── familiar.js         # Familiar assistant
```

## Usage Guide

### Desktop Icons

Click on any icon to open an application:

- **📖 Spellbook** - Browse magical spells and knowledge
- **📜 Archive** - View and manage your mystical files
- **⚙️ Settings** - Configure system preferences
- **🔮 Crystal Ball** - (Coming soon)
- **⚗️ Potions** - (Coming soon)
- **🪄 Wand Shop** - (Coming soon)

### Window Management

- **Drag** windows by their header to move them
- **Click** the × button to close a window
- Windows automatically snap to the 16px grid
- Click anywhere on a window to bring it to front

### Settings

Customize your experience:
- Toggle animations on/off
- Enable/disable particle effects
- Adjust brightness
- Control notifications
- Show/hide the familiar assistant
- Export your data as JSON
- Clear cache

### Familiar Assistant

Click the owl in the bottom-right corner for:
- Helpful tips
- Guidance on features
- Random magical wisdom

### Easter Eggs

Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

## Design Specifications

### Color Palette

- Background Dark: `#1a0f2e`
- Background Medium: `#2d1b4e`
- Accent Purple: `#6b4c9a`
- Accent Gold: `#ffd700`
- Accent Teal: `#00d4aa`
- Text Light: `#f0e6ff`
- Glow Effect: `#9d7fe8`

### Grid System

- Base grid: 16px
- Icon size: 32×32px
- Canvas: 640×480px
- All elements snap to grid for pixel-perfect alignment

### Typography

- Font: Press Start 2P (Google Fonts)
- Body text: 16px minimum
- Small text: 8-10px
- Titles: 12-14px

## Accessibility Features

- High contrast text (≥4.5:1 ratio)
- Monospaced bitmap font for legibility
- Option to disable animations
- Keyboard-friendly (Escape closes windows)
- Clear visual feedback on interactions

## Browser Compatibility

Works best on:
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

## Data Storage

All data is stored in browser localStorage:
- `arcanux_settings` - User preferences
- `arcanux_archive_files` - Archive files

Export your data anytime via Settings → Export Data

## Credits

Built following retro pixel-art best practices:
- 16px grid system for consistency
- Limited color palette for cohesion
- Pixel-perfect rendering (no blur)
- Nostalgic 8-bit/16-bit aesthetic

## License

This is a hackathon project built for educational and demonstration purposes.

---

**Enjoy your journey through the mystical realm of ARCANUX OS!** ✨🔮✨
