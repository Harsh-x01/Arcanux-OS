// ARCANUX OS - Settings Panel

class Settings {
    constructor() {
        this.settings = this.loadSettings();
    }

    loadSettings() {
        const defaults = {
            animations: true,
            notifications: true,
            familiarEnabled: true,
            volume: 70,
            brightness: 80,
            particleEffects: true
        };

        return { ...defaults, ...Utils.storage.get('settings', {}) };
    }

    saveSettings() {
        Utils.storage.set('settings', this.settings);
        this.applySettings();
    }

    applySettings() {
        // Apply animation setting
        if (!this.settings.animations) {
            document.body.style.setProperty('--animation-duration', '0s');
        } else {
            document.body.style.removeProperty('--animation-duration');
        }

        // Apply familiar visibility
        const familiar = document.getElementById('familiar-container');
        if (familiar) {
            familiar.style.display = this.settings.familiarEnabled ? 'block' : 'none';
        }

        window.notifications.add({
            message: 'Settings updated successfully!',
            duration: 2000
        });
    }

    render() {
        return `
            <div class="settings-group">
                <h3>Display Settings</h3>

                <div class="setting-item">
                    <span class="setting-label">Animations</span>
                    <div class="rune-toggle ${this.settings.animations ? 'active' : ''}"
                         data-setting="animations"></div>
                </div>

                <div class="setting-item">
                    <span class="setting-label">Particle Effects</span>
                    <div class="rune-toggle ${this.settings.particleEffects ? 'active' : ''}"
                         data-setting="particleEffects"></div>
                </div>

                <div class="setting-item">
                    <span class="setting-label">Brightness</span>
                    <input type="range"
                           class="orb-slider"
                           min="0"
                           max="100"
                           value="${this.settings.brightness}"
                           data-setting="brightness">
                    <span style="margin-left: 8px; font-size: 8px;">${this.settings.brightness}%</span>
                </div>
            </div>

            <div class="settings-group">
                <h3>System Settings</h3>

                <div class="setting-item">
                    <span class="setting-label">Notifications</span>
                    <div class="rune-toggle ${this.settings.notifications ? 'active' : ''}"
                         data-setting="notifications"></div>
                </div>

                <div class="setting-item">
                    <span class="setting-label">Familiar Assistant</span>
                    <div class="rune-toggle ${this.settings.familiarEnabled ? 'active' : ''}"
                         data-setting="familiarEnabled"></div>
                </div>

                <div class="setting-item">
                    <span class="setting-label">System Volume</span>
                    <input type="range"
                           class="orb-slider"
                           min="0"
                           max="100"
                           value="${this.settings.volume}"
                           data-setting="volume">
                    <span style="margin-left: 8px; font-size: 8px;">${this.settings.volume}%</span>
                </div>
            </div>

            <div class="settings-group">
                <h3>Data Management</h3>

                <div style="display: flex; gap: 8px;">
                    <button class="spell-nav-btn" id="export-data">Export Data</button>
                    <button class="spell-nav-btn" id="clear-data">Clear Cache</button>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        // Toggle switches
        const toggles = container.querySelectorAll('.rune-toggle');
        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const setting = toggle.dataset.setting;
                this.settings[setting] = !this.settings[setting];
                toggle.classList.toggle('active');
                this.saveSettings();
            });
        });

        // Sliders
        const sliders = container.querySelectorAll('.orb-slider');
        sliders.forEach(slider => {
            slider.addEventListener('input', (e) => {
                const setting = slider.dataset.setting;
                this.settings[setting] = parseInt(e.target.value);

                // Update display
                const display = slider.nextElementSibling;
                if (display) {
                    display.textContent = `${e.target.value}%`;
                }
            });

            slider.addEventListener('change', () => {
                this.saveSettings();
            });
        });

        // Data management buttons
        const exportBtn = container.querySelector('#export-data');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportData();
            });
        }

        const clearBtn = container.querySelector('#clear-data');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearCache();
            });
        }
    }

    exportData() {
        const data = {
            settings: this.settings,
            files: Utils.storage.get('archive_files', []),
            timestamp: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'arcanux_backup.json';
        link.click();

        window.notifications.add({
            message: 'Data exported successfully!',
            duration: 3000
        });
    }

    clearCache() {
        if (confirm('Are you sure you want to clear the cache? This action cannot be undone.')) {
            localStorage.clear();
            window.notifications.add({
                message: 'Cache cleared! Reloading...',
                duration: 2000
            });
            setTimeout(() => location.reload(), 2000);
        }
    }
}
