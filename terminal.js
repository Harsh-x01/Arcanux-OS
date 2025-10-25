// ARCANUX OS - Command Terminal

class MysticalTerminal {
    constructor() {
        this.history = [];
        this.commandHistory = [];
        this.historyIndex = -1;

        this.commands = {
            help: () => this.showHelp(),
            clear: () => this.clearTerminal(),
            about: () => 'ARCANUX OS v2.0 - A mystical operating system built with magic and code',
            time: () => new Date().toLocaleString(),
            cast: (spell) => this.castSpell(spell),
            summon: (entity) => `Summoning ${entity || 'familiar'}... ✨`,
            banish: () => 'Darkness banished! The realm is cleansed.',
            fortune: () => this.getFortune(),
            stats: () => this.getStats(),
            magic: () => '✨ Magic level: Over 9000!',
            dragon: () => this.dragonEasterEgg()
        };
    }

    render() {
        return `
            <div>
                <div id="terminal-output"
                     style="
                        background: #0a0515;
                        border: 2px solid #6b4c9a;
                        padding: 12px;
                        min-height: 240px;
                        max-height: 240px;
                        overflow-y: auto;
                        font-size: 8px;
                        line-height: 14px;
                        color: #00d4aa;
                        margin-bottom: 12px;
                        font-family: 'Press Start 2P', monospace;
                     ">
                    <div style="color: #ffd700;">ARCANUX OS Terminal v2.0</div>
                    <div style="margin: 8px 0;">Type 'help' for available commands</div>
                    <div style="margin-bottom: 8px;">================================</div>
                    ${this.history.map(line => `<div style="margin: 4px 0;">${line}</div>`).join('')}
                </div>

                <div style="display: flex; gap: 4px;">
                    <span style="color: #ffd700; font-size: 10px;">$</span>
                    <input type="text"
                           id="terminal-input"
                           autocomplete="off"
                           style="
                                flex: 1;
                                background: #0a0515;
                                border: 2px solid #6b4c9a;
                                color: #f0e6ff;
                                padding: 8px;
                                font-family: 'Press Start 2P', monospace;
                                font-size: 8px;
                           ">
                </div>

                <div style="margin-top: 12px; font-size: 8px; opacity: 0.7; text-align: center;">
                    Press ↑/↓ for command history
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        const input = container.querySelector('#terminal-input');
        const output = container.querySelector('#terminal-output');

        if (input) {
            input.focus();

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const command = input.value.trim();
                    if (command) {
                        this.executeCommand(command, output);
                        this.commandHistory.push(command);
                        this.historyIndex = this.commandHistory.length;
                        input.value = '';
                    }
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (this.historyIndex > 0) {
                        this.historyIndex--;
                        input.value = this.commandHistory[this.historyIndex];
                    }
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (this.historyIndex < this.commandHistory.length - 1) {
                        this.historyIndex++;
                        input.value = this.commandHistory[this.historyIndex];
                    } else {
                        this.historyIndex = this.commandHistory.length;
                        input.value = '';
                    }
                }
            });
        }
    }

    executeCommand(commandLine, outputEl) {
        const parts = commandLine.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');

        this.history.push(`<span style="color: #ffd700;">$ ${commandLine}</span>`);

        if (cmd === 'clear') {
            this.history = [];
        } else if (this.commands[cmd]) {
            const result = this.commands[cmd](args);
            if (result) {
                this.history.push(result);
            }
        } else {
            this.history.push(`<span style="color: #e87f7f;">Command not found: ${cmd}</span>`);
            this.history.push('Type "help" for available commands');
        }

        // Update output
        if (outputEl) {
            const historyHtml = this.history.map(line => `<div style="margin: 4px 0;">${line}</div>`).join('');
            outputEl.innerHTML = `
                <div style="color: #ffd700;">ARCANUX OS Terminal v2.0</div>
                <div style="margin: 8px 0;">Type 'help' for available commands</div>
                <div style="margin-bottom: 8px;">================================</div>
                ${historyHtml}
            `;
            outputEl.scrollTop = outputEl.scrollHeight;
        }
    }

    showHelp() {
        return `
            <div style="color: #00d4aa;">Available Commands:</div>
            <div style="margin-left: 8px;">
                <div>help - Show this message</div>
                <div>clear - Clear terminal</div>
                <div>about - System information</div>
                <div>time - Show current time</div>
                <div>cast [spell] - Cast a spell</div>
                <div>summon [entity] - Summon entity</div>
                <div>banish - Banish darkness</div>
                <div>fortune - Get your fortune</div>
                <div>stats - Show statistics</div>
                <div>magic - Check magic level</div>
                <div>dragon - ???</div>
            </div>
        `;
    }

    clearTerminal() {
        this.history = [];
        return null;
    }

    castSpell(spell) {
        const spells = {
            light: '☀️ A brilliant light illuminates the darkness!',
            fire: '🔥 Flames erupt from your fingertips!',
            ice: '❄️ Frost spreads across the ground!',
            heal: '💚 Healing energy washes over you!',
            default: '✨ A spark of magic appears...'
        };

        return spells[spell?.toLowerCase()] || spells.default;
    }

    getFortune() {
        const fortunes = [
            '🔮 Great power awaits those who seek knowledge...',
            '🔮 The stars align in your favor today!',
            '🔮 A mystical discovery is near...',
            '🔮 Your familiar brings good tidings!',
            '🔮 Ancient wisdom shall guide your path...',
            '🔮 Magic flows strongly through you today!',
        ];

        return Utils.randomElement(fortunes);
    }

    getStats() {
        const level = Math.floor(Utils.storage.get('player_xp', 0) / 100) + 1;
        const spellsCast = Utils.storage.get('spell_cast_count', 0);
        const potionsBrewed = Utils.storage.get('potions_brewed', 0);

        return `
            <div style="color: #ffd700;">===== STATS =====</div>
            <div>Level: ${level}</div>
            <div>XP: ${Utils.storage.get('player_xp', 0)}</div>
            <div>Spells Cast: ${spellsCast}</div>
            <div>Potions Brewed: ${potionsBrewed}</div>
            <div>Current Theme: ${Utils.storage.get('current_theme', 'arcane')}</div>
            <div style="color: #ffd700;">================</div>
        `;
    }

    dragonEasterEgg() {
        return `
            <div style="color: #ff6600;">
            <pre style="font-size: 6px; line-height: 8px;">
   /\\___/\\
  (  o.o  )
   >  ^  <
  /|     |\\
 (_|     |_)
            </pre>
            A wild dragon appears!
            </div>
        `;
    }
}
