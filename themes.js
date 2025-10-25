// ARCANUX OS - Theme Switcher

class ThemeManager {
    constructor() {
        this.currentTheme = Utils.storage.get('current_theme', 'arcane');
        this.themes = {
            arcane: {
                name: '✨ Arcane (Default)',
                colors: {
                    bgDark: '#1a0f2e',
                    bgMedium: '#2d1b4e',
                    accentPrimary: '#6b4c9a',
                    accentGold: '#ffd700',
                    accentTeal: '#00d4aa',
                    textLight: '#f0e6ff',
                    glow: '#9d7fe8'
                }
            },
            fire: {
                name: '🔥 Fire Elemental',
                colors: {
                    bgDark: '#2e0f0a',
                    bgMedium: '#4e1b1b',
                    accentPrimary: '#9a4c4c',
                    accentGold: '#ff6600',
                    accentTeal: '#ffaa00',
                    textLight: '#ffe6f0',
                    glow: '#e87f7f'
                }
            },
            water: {
                name: '💧 Water Elemental',
                colors: {
                    bgDark: '#0a152e',
                    bgMedium: '#1b2d4e',
                    accentPrimary: '#4c6b9a',
                    accentGold: '#00aaff',
                    accentTeal: '#00d4ff',
                    textLight: '#e6f0ff',
                    glow: '#7fb8e8'
                }
            },
            earth: {
                name: '🌿 Earth Elemental',
                colors: {
                    bgDark: '#1a2e0f',
                    bgMedium: '#2d4e1b',
                    accentPrimary: '#6b9a4c',
                    accentGold: '#88cc00',
                    accentTeal: '#00aa44',
                    textLight: '#f0ffe6',
                    glow: '#a8e87f'
                }
            },
            air: {
                name: '💨 Air Elemental',
                colors: {
                    bgDark: '#1a1a2e',
                    bgMedium: '#2d2d4e',
                    accentPrimary: '#7f7f9a',
                    accentGold: '#ccccff',
                    accentTeal: '#aaddff',
                    textLight: '#f0f0ff',
                    glow: '#b8b8e8'
                }
            }
        };
    }

    render() {
        return `
            <div>
                <h3 style="font-size: 12px; color: var(--color-accent-gold); margin-bottom: 16px;">
                    🎨 Elemental Themes
                </h3>

                <p style="font-size: 8px; margin-bottom: 16px; opacity: 0.8;">
                    Choose your elemental affinity to change the realm's appearance
                </p>

                <div style="display: grid; gap: 12px;">
                    ${Object.entries(this.themes).map(([key, theme]) => `
                        <div class="theme-option ${this.currentTheme === key ? 'active' : ''}"
                             data-theme="${key}"
                             style="
                                padding: 12px;
                                border: 2px solid ${this.currentTheme === key ? 'var(--color-accent-gold)' : 'var(--color-accent-purple)'};
                                background: ${this.currentTheme === key ? 'rgba(109, 76, 154, 0.3)' : 'rgba(45, 27, 78, 0.2)'};
                                cursor: pointer;
                                transition: all 0.2s;
                            ">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="font-size: 10px;">${theme.name}</span>
                                ${this.currentTheme === key ? '<span style="color: var(--color-accent-gold);">✓</span>' : ''}
                            </div>
                            <div style="display: flex; gap: 4px; margin-top: 8px;">
                                ${Object.values(theme.colors).slice(0, 5).map(color => `
                                    <div style="width: 16px; height: 16px; background: ${color}; border: 1px solid rgba(255,255,255,0.3);"></div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top: 24px; padding: 12px; background: rgba(109, 76, 154, 0.2); font-size: 8px;">
                    <p style="margin-bottom: 4px;">💡 Current Theme: <strong>${this.themes[this.currentTheme].name}</strong></p>
                    <p style="opacity: 0.7;">Themes affect the entire OS color scheme and ambient effects!</p>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        const themeOptions = container.querySelectorAll('.theme-option');

        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const themeKey = option.dataset.theme;
                this.applyTheme(themeKey);

                // Re-render
                container.innerHTML = this.render();
                this.attachEvents(container);

                window.notifications.add({
                    message: `Theme changed to ${this.themes[themeKey].name}`,
                    duration: 3000
                });
            });

            // Hover effect
            option.addEventListener('mouseenter', () => {
                if (!option.classList.contains('active')) {
                    option.style.borderColor = 'var(--color-accent-teal)';
                    option.style.background = 'rgba(109, 76, 154, 0.25)';
                }
            });

            option.addEventListener('mouseleave', () => {
                if (!option.classList.contains('active')) {
                    option.style.borderColor = 'var(--color-accent-purple)';
                    option.style.background = 'rgba(45, 27, 78, 0.2)';
                }
            });
        });
    }

    applyTheme(themeKey) {
        if (!this.themes[themeKey]) return;

        this.currentTheme = themeKey;
        Utils.storage.set('current_theme', themeKey);

        const theme = this.themes[themeKey];
        const root = document.documentElement;

        // Update CSS variables
        root.style.setProperty('--color-bg-dark', theme.colors.bgDark);
        root.style.setProperty('--color-bg-medium', theme.colors.bgMedium);
        root.style.setProperty('--color-accent-purple', theme.colors.accentPrimary);
        root.style.setProperty('--color-accent-gold', theme.colors.accentGold);
        root.style.setProperty('--color-accent-teal', theme.colors.accentTeal);
        root.style.setProperty('--color-text-light', theme.colors.textLight);
        root.style.setProperty('--color-glow', theme.colors.glow);

        // Unlock achievement
        if (window.achievements) {
            window.achievements.unlock('theme_master');
        }
    }

    initialize() {
        // Apply saved theme on load
        this.applyTheme(this.currentTheme);
    }
}
