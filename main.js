// ARCANUX OS - Main Application Entry Point

// Global state
window.currentScreen = null;

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔮 Initializing ARCANUX OS v2.0...');

    // Initialize renderer
    window.renderer = new Renderer('main-canvas');
    window.renderer.start();

    // Initialize core systems
    window.notifications = new NotificationSystem();
    window.familiar = new Familiar();
    window.desktop = new Desktop();
    window.boot = new BootScreen();

    // Initialize new features
    window.achievements = new AchievementSystem();
    window.themeManager = new ThemeManager();
    window.themeManager.initialize(); // Apply saved theme
    window.clock = new MysticalClock();
    window.screensaver = new Screensaver();

    // Start boot sequence
    window.boot.show();

    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join(',') === konamiSequence.join(',')) {
            window.notifications.add({
                message: '✨ Secret spell unlocked! You found the hidden enchantment! ✨',
                duration: 5000
            });
            window.familiar.speak('Impressive! You discovered an ancient secret code. You are truly a master arcanist!');
            window.achievements.unlock('secret_finder');
        }
    });

    // Periodic familiar tips (every 2 minutes)
    setInterval(() => {
        if (window.currentScreen === 'desktop' && Math.random() > 0.7) {
            window.familiar.randomTip();
        }
    }, 120000);

    // Check for sage achievement based on XP
    setInterval(() => {
        const xp = Utils.storage.get('player_xp', 0);
        const level = Math.floor(xp / 100) + 1;
        if (level >= 5) {
            window.achievements.unlock('sage');
        }
    }, 5000);

    console.log('✨ ARCANUX OS v2.0 initialized successfully!');
    console.log('📊 System Statistics:');
    console.log(`   - Apps: ${window.desktop.apps.length}`);
    console.log(`   - Achievements: ${Object.keys(window.achievements.achievements).length}`);
    console.log(`   - Theme: ${window.themeManager.currentTheme}`);
});

// Handle window resize for responsive scaling
window.addEventListener('resize', () => {
    // The CSS handles scaling, but we can add additional logic here if needed
});

// Prevent context menu for immersive experience (optional)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});
