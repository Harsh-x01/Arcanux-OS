// ARCANUX OS - Achievement System

class AchievementSystem {
    constructor() {
        this.achievements = {
            first_quest: {
                id: 'first_quest',
                name: 'Quest Beginner',
                description: 'Complete your first quest',
                icon: '📜',
                unlocked: false
            },
            spell_caster: {
                id: 'spell_caster',
                name: 'Apprentice Mage',
                description: 'Cast your first spell',
                icon: '✨',
                unlocked: false
            },
            master_mage: {
                id: 'master_mage',
                name: 'Master Mage',
                description: 'Cast 10 spells',
                icon: '🔮',
                unlocked: false
            },
            alchemist: {
                id: 'alchemist',
                name: 'Budding Alchemist',
                description: 'Brew your first potion',
                icon: '⚗️',
                unlocked: false
            },
            master_alchemist: {
                id: 'master_alchemist',
                name: 'Master Alchemist',
                description: 'Brew 5 potions',
                icon: '🧪',
                unlocked: false
            },
            theme_master: {
                id: 'theme_master',
                name: 'Elemental Affinity',
                description: 'Change your theme',
                icon: '🎨',
                unlocked: false
            },
            explorer: {
                id: 'explorer',
                name: 'Realm Explorer',
                description: 'Open all applications',
                icon: '🗺️',
                unlocked: false
            },
            sage: {
                id: 'sage',
                name: 'Wise Sage',
                description: 'Reach Level 5',
                icon: '🧙',
                unlocked: false
            },
            commander: {
                id: 'commander',
                name: 'Command Master',
                description: 'Use the terminal',
                icon: '⌨️',
                unlocked: false
            },
            star_gazer: {
                id: 'star_gazer',
                name: 'Star Gazer',
                description: 'Discover a constellation',
                icon: '⭐',
                unlocked: false
            }
        };

        this.loadProgress();
    }

    loadProgress() {
        const saved = Utils.storage.get('achievements', {});
        Object.keys(saved).forEach(key => {
            if (this.achievements[key]) {
                this.achievements[key].unlocked = saved[key].unlocked;
            }
        });
    }

    saveProgress() {
        Utils.storage.set('achievements', this.achievements);
    }

    unlock(achievementId) {
        const achievement = this.achievements[achievementId];
        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            this.saveProgress();

            // Show notification
            window.notifications.add({
                message: `🏆 Achievement Unlocked: ${achievement.name}!`,
                duration: 5000
            });

            // Familiar congratulations
            if (window.familiar) {
                window.familiar.speak(`Congratulations! You've earned the "${achievement.name}" achievement!`);
            }

            return true;
        }
        return false;
    }

    getProgress() {
        const total = Object.keys(this.achievements).length;
        const unlocked = Object.values(this.achievements).filter(a => a.unlocked).length;
        return { unlocked, total, percentage: Math.round((unlocked / total) * 100) };
    }

    render() {
        const progress = this.getProgress();

        return `
            <div>
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px;">
                    🏆 Achievements
                </h3>

                <div style="margin-bottom: 16px; padding: 12px; background: rgba(107, 76, 154, 0.3); border: 2px solid #ffd700;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 10px;">
                        <span>Progress</span>
                        <span>${progress.unlocked}/${progress.total} (${progress.percentage}%)</span>
                    </div>
                    <div style="background: #1a0f2e; height: 12px; border: 1px solid #6b4c9a;">
                        <div style="
                            background: linear-gradient(90deg, #ffd700, #00d4aa);
                            height: 100%;
                            width: ${progress.percentage}%;
                            transition: width 0.5s;
                        "></div>
                    </div>
                </div>

                <div style="display: grid; gap: 8px; max-height: 300px; overflow-y: auto;">
                    ${Object.values(this.achievements).map(achievement => `
                        <div style="
                            padding: 12px;
                            background: ${achievement.unlocked ? 'rgba(0, 212, 170, 0.2)' : 'rgba(45, 27, 78, 0.3)'};
                            border: 2px solid ${achievement.unlocked ? '#00d4aa' : '#6b4c9a'};
                            ${!achievement.unlocked ? 'opacity: 0.6;' : ''}
                        ">
                            <div style="display: flex; gap: 12px; align-items: start;">
                                <div style="font-size: 24px; ${!achievement.unlocked ? 'filter: grayscale(1);' : ''}">
                                    ${achievement.icon}
                                </div>
                                <div style="flex: 1;">
                                    <div style="font-size: 10px; margin-bottom: 4px; color: ${achievement.unlocked ? '#ffd700' : '#9d7fe8'};">
                                        ${achievement.name}
                                        ${achievement.unlocked ? ' ✓' : ''}
                                    </div>
                                    <div style="font-size: 8px; opacity: 0.8;">
                                        ${achievement.description}
                                    </div>
                                    ${achievement.unlocked ? `
                                        <div style="font-size: 8px; margin-top: 4px; color: #00d4aa;">
                                            Unlocked!
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        // No interactive events needed for now, just display
    }
}
