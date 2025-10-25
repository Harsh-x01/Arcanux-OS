// ARCANUX OS - Start Menu Launcher

class Launcher {
    constructor() {
        this.isOpen = false;
        this.recentApps = Utils.storage.get('recent_apps', []);
        this.maxRecent = 6;

        this.createLauncherButton();
        this.createStartMenu();
        this.attachEvents();
    }

    createLauncherButton() {
        this.button = document.createElement('div');
        this.button.id = 'launcher-button';
        this.button.innerHTML =
            '<div class="orb-outer">' +
                '<div class="orb-inner">' +
                    '<div class="orb-rune">✦</div>' +
                '</div>' +
            '</div>';

        const desktopScreen = document.getElementById('desktop-screen');
        if (desktopScreen) {
            desktopScreen.appendChild(this.button);
        }
    }

    createStartMenu() {
        this.menu = document.createElement('div');
        this.menu.id = 'start-menu';
        this.menu.className = 'hidden';

        this.menu.innerHTML =
            '<div class="start-menu-header">' +
                '<span class="start-menu-title">✦ ARCANUX APPS ✦</span>' +
            '</div>' +
            '<div class="start-menu-section">' +
                '<div class="section-label">Recent</div>' +
                '<div id="recent-apps-grid" class="apps-grid"></div>' +
            '</div>' +
            '<div class="start-menu-section">' +
                '<div class="section-label">All Applications</div>' +
                '<div id="all-apps-grid" class="apps-grid"></div>' +
            '</div>' +
            '<div class="start-menu-footer">' +
                '<div class="footer-item" id="settings-quick">' +
                    '<span>⚙️</span>' +
                    '<span>Settings</span>' +
                '</div>' +
                '<div class="footer-item" id="power-options">' +
                    '<span>🔮</span>' +
                    '<span>Power</span>' +
                '</div>' +
            '</div>';

        const desktopScreen = document.getElementById('desktop-screen');
        if (desktopScreen) {
            desktopScreen.appendChild(this.menu);
            // Populate apps after a short delay to ensure DOM is ready
            setTimeout(() => {
                this.populateApps();
            }, 100);
        }
    }

    populateApps() {
        const allAppsGrid = document.getElementById('all-apps-grid');
        const recentAppsGrid = document.getElementById('recent-apps-grid');

        // Safety check
        if (!allAppsGrid || !recentAppsGrid) {
            return;
        }

        // Get apps from desktop
        const apps = window.desktop ? window.desktop.apps : [];

        // Clear grids
        allAppsGrid.innerHTML = '';
        recentAppsGrid.innerHTML = '';

        // Populate all apps
        apps.forEach(app => {
            const appTile = this.createAppTile(app);
            allAppsGrid.appendChild(appTile);
        });

        // Populate recent apps
        if (this.recentApps.length > 0) {
            this.recentApps.slice(0, this.maxRecent).forEach(appId => {
                const app = apps.find(a => a.id === appId);
                if (app) {
                    const appTile = this.createAppTile(app);
                    recentAppsGrid.appendChild(appTile);
                }
            });
        }
    }

    createAppTile(app) {
        const tile = document.createElement('div');
        tile.className = 'app-tile';
        tile.dataset.appId = app.id;

        tile.innerHTML =
            '<div class="app-tile-icon">' + app.icon + '</div>' +
            '<div class="app-tile-name">' + app.name + '</div>';

        tile.addEventListener('click', () => {
            this.launchApp(app);
        });

        return tile;
    }

    launchApp(app) {
        // Add to recent apps
        this.addToRecent(app.id);

        // Open the app via desktop
        if (window.desktop) {
            window.desktop.openApp(app);
        }

        // Close start menu
        this.close();
    }

    addToRecent(appId) {
        // Remove if already exists
        this.recentApps = this.recentApps.filter(id => id !== appId);

        // Add to beginning
        this.recentApps.unshift(appId);

        // Keep only max recent
        if (this.recentApps.length > this.maxRecent) {
            this.recentApps = this.recentApps.slice(0, this.maxRecent);
        }

        // Save to storage
        Utils.storage.set('recent_apps', this.recentApps);
    }

    attachEvents() {
        // Toggle button click
        if (this.button) {
            this.button.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.toggle();
            });
        }

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.menu.contains(e.target) && e.target !== this.button) {
                this.close();
            }
        });

        // Settings quick access
        const settingsQuick = document.getElementById('settings-quick');
        if (settingsQuick) {
            settingsQuick.addEventListener('click', () => {
                const settingsApp = window.desktop.apps.find(a => a.id === 'settings');
                if (settingsApp) {
                    this.launchApp(settingsApp);
                }
            });
        }

        // Power options
        const powerOptions = document.getElementById('power-options');
        if (powerOptions) {
            powerOptions.addEventListener('click', () => {
                this.showPowerMenu();
            });
        }

        // Keyboard shortcut (Windows/Super key simulation with Escape)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Meta' || e.key === 'Super') {
                e.preventDefault();
                this.toggle();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        this.menu.classList.remove('hidden');
        this.menu.classList.add('start-menu-open');
        this.button.classList.add('launcher-active');

        // Refresh apps list
        this.populateApps();

        // Play animation
        setTimeout(() => {
            this.menu.style.opacity = '1';
            this.menu.style.transform = 'scale(1)';
        }, 10);
    }

    close() {
        this.isOpen = false;
        this.menu.style.opacity = '0';
        this.menu.style.transform = 'scale(0.95)';
        this.button.classList.remove('launcher-active');

        setTimeout(() => {
            this.menu.classList.add('hidden');
            this.menu.classList.remove('start-menu-open');
        }, 200);
    }

    showPowerMenu() {
        const options = [
            { icon: '🌙', label: 'Sleep', action: () => this.sleep() },
            { icon: '🔄', label: 'Restart', action: () => this.restart() },
            { icon: '🔴', label: 'Shutdown', action: () => this.shutdown() }
        ];

        // Create power menu overlay
        const overlay = document.createElement('div');
        overlay.className = 'power-menu-overlay';

        const powerOptionsHTML = options.map(opt =>
            '<div class="power-option" data-action="' + opt.label.toLowerCase() + '">' +
                '<span class="power-icon">' + opt.icon + '</span>' +
                '<span class="power-label">' + opt.label + '</span>' +
            '</div>'
        ).join('');

        overlay.innerHTML =
            '<div class="power-menu">' +
                '<div class="power-menu-title">Power Options</div>' +
                '<div class="power-options-list">' +
                    powerOptionsHTML +
                '</div>' +
                '<button class="power-cancel">Cancel</button>' +
            '</div>';

        document.body.appendChild(overlay);

        // Attach events
        overlay.querySelector('.power-cancel').addEventListener('click', () => {
            overlay.remove();
        });

        options.forEach(opt => {
            const elem = overlay.querySelector(`[data-action="${opt.label.toLowerCase()}"]`);
            if (elem) {
                elem.addEventListener('click', () => {
                    opt.action();
                    overlay.remove();
                });
            }
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.remove();
            }
        });
    }

    sleep() {
        // Close launcher first
        this.close();

        // Activate screensaver after a short delay
        setTimeout(() => {
            if (window.screensaver) {
                window.screensaver.activate();
            }
        }, 300);
    }

    restart() {
        // Show boot screen and reload
        document.getElementById('boot-screen').classList.add('active');
        document.getElementById('desktop-screen').classList.remove('active');

        setTimeout(() => {
            location.reload();
        }, 2000);
    }

    shutdown() {
        // Fade to black
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.background = 'black';
        overlay.style.zIndex = '10000';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 1s';

        document.body.appendChild(overlay);

        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 10);

        setTimeout(() => {
            overlay.innerHTML =
                '<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #ffd700; font-family: \'Press Start 2P\', monospace; font-size: 16px; text-align: center;">' +
                    '<div style="font-size: 48px; margin-bottom: 20px;">✦</div>' +
                    '<div>ARCANUX OS</div>' +
                    '<div style="font-size: 10px; margin-top: 10px; opacity: 0.7;">Shutting down...</div>' +
                '</div>';
        }, 1000);
    }
}
