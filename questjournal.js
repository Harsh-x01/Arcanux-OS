// ARCANUX OS - Quest Journal (To-Do List with XP)

class QuestJournal {
    constructor() {
        this.quests = this.loadQuests();
        this.xp = Utils.storage.get('player_xp', 0);
        this.level = this.calculateLevel();
    }

    loadQuests() {
        const saved = Utils.storage.get('quests');
        if (saved) return saved;

        return [
            { id: 1, title: 'Explore the Spellbook', completed: false, xp: 10 },
            { id: 2, title: 'Visit the Grand Archive', completed: false, xp: 10 },
            { id: 3, title: 'Customize your Settings', completed: false, xp: 15 },
            { id: 4, title: 'Speak with your Familiar', completed: false, xp: 20 }
        ];
    }

    saveQuests() {
        Utils.storage.set('quests', this.quests);
        Utils.storage.set('player_xp', this.xp);
    }

    calculateLevel() {
        return Math.floor(this.xp / 100) + 1;
    }

    render() {
        const xpToNextLevel = 100 - (this.xp % 100);
        const xpProgress = (this.xp % 100);

        return `
            <div>
                <div style="margin-bottom: 16px; padding: 12px; background: rgba(107, 76, 154, 0.3); border: 2px solid #ffd700;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span style="font-size: 10px;">⭐ Level ${this.level} Arcanist</span>
                        <span style="font-size: 8px; color: #00d4aa;">${this.xp} XP</span>
                    </div>
                    <div style="background: #1a0f2e; height: 8px; border: 1px solid #6b4c9a;">
                        <div style="background: linear-gradient(90deg, #ffd700, #00d4aa); height: 100%; width: ${xpProgress}%;"></div>
                    </div>
                    <div style="font-size: 8px; margin-top: 4px; opacity: 0.7;">
                        ${xpToNextLevel} XP to next level
                    </div>
                </div>

                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 12px;">
                    📜 Active Quests
                </h3>

                <div id="quest-list">
                    ${this.quests.map(quest => `
                        <div class="quest-item" style="
                            margin-bottom: 12px;
                            padding: 12px;
                            background: rgba(45, 27, 78, 0.5);
                            border: 2px solid ${quest.completed ? '#00d4aa' : '#6b4c9a'};
                            ${quest.completed ? 'opacity: 0.6;' : ''}
                        ">
                            <div style="display: flex; justify-content: space-between; align-items: start;">
                                <div style="flex: 1;">
                                    <div style="font-size: 10px; margin-bottom: 4px; ${quest.completed ? 'text-decoration: line-through;' : ''}">
                                        ${quest.completed ? '✅' : '⬜'} ${quest.title}
                                    </div>
                                    <div style="font-size: 8px; color: #ffd700;">+${quest.xp} XP</div>
                                </div>
                                ${!quest.completed ? `
                                    <button class="complete-quest spell-nav-btn" data-quest-id="${quest.id}" style="padding: 4px 8px; font-size: 8px;">
                                        Complete
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top: 16px;">
                    <input type="text" id="new-quest-input" placeholder="New quest title..." style="
                        width: 100%;
                        padding: 8px;
                        background: #1a0f2e;
                        border: 2px solid #6b4c9a;
                        color: #f0e6ff;
                        font-family: 'Press Start 2P', monospace;
                        font-size: 8px;
                        margin-bottom: 8px;
                    ">
                    <button id="add-quest-btn" class="spell-nav-btn" style="width: 100%;">
                        + Add New Quest
                    </button>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        // Complete quest buttons
        const completeBtns = container.querySelectorAll('.complete-quest');
        completeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const questId = parseInt(btn.dataset.questId);
                this.completeQuest(questId, container);
            });
        });

        // Add quest button
        const addBtn = container.querySelector('#add-quest-btn');
        const input = container.querySelector('#new-quest-input');

        if (addBtn && input) {
            const addQuest = () => {
                const title = input.value.trim();
                if (title) {
                    this.addQuest(title, container);
                    input.value = '';
                }
            };

            addBtn.addEventListener('click', addQuest);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addQuest();
                }
            });
        }
    }

    completeQuest(questId, container) {
        const quest = this.quests.find(q => q.id === questId);
        if (quest && !quest.completed) {
            quest.completed = true;
            this.xp += quest.xp;
            const oldLevel = this.level;
            this.level = this.calculateLevel();

            this.saveQuests();

            window.notifications.add({
                message: `Quest completed! +${quest.xp} XP`,
                duration: 3000
            });

            if (this.level > oldLevel) {
                window.notifications.add({
                    message: `🎉 Level Up! You are now Level ${this.level}!`,
                    duration: 5000
                });
                window.familiar.speak(`Congratulations! You've reached Level ${this.level}! Your magical prowess grows!`);
            }

            // Re-render
            container.innerHTML = this.render();
            this.attachEvents(container);

            // Update achievements
            if (window.achievements) {
                window.achievements.unlock('first_quest');
            }
        }
    }

    addQuest(title, container) {
        const newQuest = {
            id: Date.now(),
            title: title,
            completed: false,
            xp: Utils.randomInt(10, 30)
        };

        this.quests.unshift(newQuest);
        this.saveQuests();

        window.notifications.add({
            message: 'New quest added!',
            duration: 2000
        });

        // Re-render
        container.innerHTML = this.render();
        this.attachEvents(container);
    }
}
