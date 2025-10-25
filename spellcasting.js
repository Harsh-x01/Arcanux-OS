// ARCANUX OS - Spell Casting Mini-Game

class SpellCasting {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.isDrawing = false;
        this.points = [];
        this.knownSpells = Utils.storage.get('known_spells', ['light', 'protection']);
        this.spellPatterns = {
            light: { pattern: 'circle', symbol: '☀️', effect: 'Creates brilliant light' },
            protection: { pattern: 'square', symbol: '🛡️', effect: 'Shields from harm' },
            fire: { pattern: 'triangle', symbol: '🔥', effect: 'Conjures flames' },
            ice: { pattern: 'zigzag', symbol: '❄️', effect: 'Freezes targets' },
            wind: { pattern: 'spiral', symbol: '💨', effect: 'Summons gusts' }
        };
        this.castCount = Utils.storage.get('spell_cast_count', 0);
    }

    render() {
        return `
            <div>
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px;">
                    ✨ Spell Casting Chamber
                </h3>

                <div style="margin-bottom: 16px;">
                    <canvas id="spell-canvas"
                            width="280"
                            height="200"
                            style="
                                border: 2px solid #6b4c9a;
                                background: #0a0515;
                                cursor: crosshair;
                                display: block;
                                image-rendering: pixelated;
                            "></canvas>
                    <p style="font-size: 8px; margin-top: 8px; text-align: center; opacity: 0.7;">
                        Draw runes with your mouse to cast spells
                    </p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px;">
                    <button class="spell-nav-btn" id="cast-spell">Cast Spell</button>
                    <button class="spell-nav-btn" id="clear-canvas">Clear</button>
                </div>

                <div style="padding: 12px; background: rgba(45, 27, 78, 0.5); margin-bottom: 16px;">
                    <h4 style="font-size: 10px; color: #00d4aa; margin-bottom: 8px;">Known Spells:</h4>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${this.knownSpells.map(spellKey => {
                            const spell = this.spellPatterns[spellKey];
                            return `
                                <div style="font-size: 8px; padding: 4px 8px; background: rgba(107, 76, 154, 0.3); border: 1px solid #6b4c9a;">
                                    ${spell.symbol} ${spellKey}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div style="font-size: 8px; padding: 12px; background: rgba(109, 76, 154, 0.2);">
                    <p style="margin-bottom: 4px;">📊 Casting Statistics:</p>
                    <p>Spells Cast: ${this.castCount}</p>
                    <p>Known Spells: ${this.knownSpells.length}/${Object.keys(this.spellPatterns).length}</p>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        this.canvas = container.querySelector('#spell-canvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.strokeStyle = '#ffd700';
        this.ctx.lineWidth = 2;

        // Drawing events
        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseleave', () => this.stopDrawing());

        // Buttons
        const castBtn = container.querySelector('#cast-spell');
        const clearBtn = container.querySelector('#clear-canvas');

        if (castBtn) {
            castBtn.addEventListener('click', () => this.castSpell(container));
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearCanvas());
        }
    }

    startDrawing(e) {
        this.isDrawing = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this.points = [[x, y]];
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }

    draw(e) {
        if (!this.isDrawing) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.points.push([x, y]);
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
    }

    stopDrawing() {
        this.isDrawing = false;
    }

    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.points = [];
    }

    castSpell(container) {
        if (this.points.length < 10) {
            window.notifications.add({
                message: 'Draw a rune pattern first!',
                duration: 2000
            });
            return;
        }

        // Analyze pattern (simplified detection)
        const pattern = this.analyzePattern();
        const detectedSpell = this.matchPattern(pattern);

        if (detectedSpell) {
            const spell = this.spellPatterns[detectedSpell];
            this.castCount++;
            Utils.storage.set('spell_cast_count', this.castCount);

            window.notifications.add({
                message: `${spell.symbol} ${detectedSpell.toUpperCase()} spell cast! ${spell.effect}`,
                duration: 4000
            });

            // Visual effect
            this.showCastEffect();

            // Unlock new spells based on cast count
            if (this.castCount >= 5 && !this.knownSpells.includes('fire')) {
                this.knownSpells.push('fire');
                Utils.storage.set('known_spells', this.knownSpells);
                window.notifications.add({
                    message: '🔥 New spell learned: FIRE!',
                    duration: 5000
                });
            }

            if (this.castCount >= 10 && !this.knownSpells.includes('ice')) {
                this.knownSpells.push('ice');
                Utils.storage.set('known_spells', this.knownSpells);
                window.notifications.add({
                    message: '❄️ New spell learned: ICE!',
                    duration: 5000
                });
            }

            // Update achievements
            if (window.achievements) {
                window.achievements.unlock('spell_caster');
                if (this.castCount >= 10) {
                    window.achievements.unlock('master_mage');
                }
            }

            // Re-render after a delay
            setTimeout(() => {
                this.clearCanvas();
                container.innerHTML = this.render();
                this.attachEvents(container);
            }, 1500);
        } else {
            window.notifications.add({
                message: 'Unknown rune pattern... Try again!',
                duration: 2000
            });
            this.clearCanvas();
        }
    }

    analyzePattern() {
        if (this.points.length < 10) return 'unknown';

        // Calculate bounding box
        const xs = this.points.map(p => p[0]);
        const ys = this.points.map(p => p[1]);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        const width = maxX - minX;
        const height = maxY - minY;
        const aspectRatio = width / height;

        // Simple pattern detection based on aspect ratio and shape
        if (Math.abs(aspectRatio - 1) < 0.3) {
            return 'circle'; // Roughly square = circle
        } else if (aspectRatio > 1.5) {
            return 'zigzag'; // Wide pattern
        } else if (aspectRatio < 0.7) {
            return 'square'; // Tall pattern
        } else {
            return Utils.randomElement(['triangle', 'spiral']);
        }
    }

    matchPattern(pattern) {
        // Match detected pattern to known spells
        for (const [spellKey, spell] of Object.entries(this.spellPatterns)) {
            if (spell.pattern === pattern && this.knownSpells.includes(spellKey)) {
                return spellKey;
            }
        }
        return null;
    }

    showCastEffect() {
        // Flash the canvas with magical colors
        this.ctx.fillStyle = 'rgba(255, 215, 0, 0.5)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        setTimeout(() => {
            this.ctx.fillStyle = 'rgba(0, 212, 170, 0.3)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }, 100);
    }
}
