// ARCANUX OS - Boot Screen

class BootScreen {
    constructor() {
        this.element = document.getElementById('boot-screen');
        this.bootDuration = 3000; // 3 seconds
    }

    show() {
        window.currentScreen = 'boot';
        this.element.classList.add('active');

        // Play boot sequence
        setTimeout(() => {
            this.complete();
        }, this.bootDuration);
    }

    complete() {
        // Fade out boot screen
        this.element.classList.remove('active');

        // Show desktop after transition
        setTimeout(() => {
            window.desktop.show();

            // Initialize launcher after desktop is ready
            if (typeof Launcher !== 'undefined') {
                window.launcher = new Launcher();
            }

            // Show welcome notification
            window.notifications.add({
                message: 'Welcome to ARCANUX OS! The mystical realm awaits...',
                duration: 5000
            });

            // Single familiar greeting on boot (only once)
            setTimeout(() => {
                if (window.familiar) {
                    window.familiar.speak('Greetings, Arcanist! I am your familiar guide. Click me if you need assistance!');
                }
            }, 1000);
        }, 500);
    }
}
