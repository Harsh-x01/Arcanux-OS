// ARCANUX OS - Constellation Map

class ConstellationMap {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.constellations = [
            {
                name: 'The Wizard',
                stars: [[100, 80], [120, 60], [140, 80], [120, 100]],
                lore: 'The eternal seeker of knowledge, forever gazing at the cosmos'
            },
            {
                name: 'The Dragon',
                stars: [[200, 120], [220, 100], [240, 120], [220, 140], [240, 160]],
                lore: 'Ancient guardian of mystical realms and keeper of secrets'
            },
            {
                name: 'The Chalice',
                stars: [[80, 180], [100, 160], [120, 180], [100, 200]],
                lore: 'Vessel of infinite wisdom, overflow of eternal magic'
            }
        ];
        this.selectedConstellation = null;
    }

    render() {
        return `
            <div>
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px;">
                    ⭐ Constellation Map
                </h3>

                <canvas id="constellation-canvas"
                        width="280"
                        height="220"
                        style="
                            border: 2px solid #6b4c9a;
                            background: #0a0515;
                            display: block;
                            margin-bottom: 12px;
                            image-rendering: pixelated;
                            cursor: pointer;
                        "></canvas>

                <div style="padding: 12px; background: rgba(45, 27, 78, 0.5); font-size: 8px; min-height: 60px;">
                    ${this.selectedConstellation ? `
                        <div>
                            <h4 style="font-size: 10px; color: #ffd700; margin-bottom: 8px;">
                                ✨ ${this.selectedConstellation.name}
                            </h4>
                            <p style="line-height: 14px; opacity: 0.9;">
                                ${this.selectedConstellation.lore}
                            </p>
                        </div>
                    ` : `
                        <p style="opacity: 0.6; text-align: center; padding: 16px;">
                            Click on stars to discover constellations...
                        </p>
                    `}
                </div>

                <div style="margin-top: 12px; font-size: 8px; text-align: center; opacity: 0.7;">
                    ${this.constellations.length} constellations discovered
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        this.canvas = container.querySelector('#constellation-canvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;

        this.drawSky();

        // Click detection
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.checkStarClick(x, y, container);
        });
    }

    drawSky() {
        // Clear
        this.ctx.fillStyle = '#0a0515';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Background stars
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const brightness = Math.random();
            this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.5})`;
            this.ctx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
        }

        // Draw constellations
        this.constellations.forEach(constellation => {
            this.drawConstellation(constellation, constellation === this.selectedConstellation);
        });
    }

    drawConstellation(constellation, highlighted) {
        // Draw connecting lines
        if (highlighted) {
            this.ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            constellation.stars.forEach((star, i) => {
                if (i === 0) {
                    this.ctx.moveTo(star[0], star[1]);
                } else {
                    this.ctx.lineTo(star[0], star[1]);
                }
            });
            this.ctx.closePath();
            this.ctx.stroke();
        }

        // Draw stars
        constellation.stars.forEach(star => {
            this.ctx.fillStyle = highlighted ? '#ffd700' : '#ffffff';
            this.ctx.fillRect(star[0] - 1, star[1] - 1, 3, 3);

            if (highlighted) {
                // Glow effect
                this.ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
                this.ctx.fillRect(star[0] - 2, star[1] - 2, 5, 5);
            }
        });
    }

    checkStarClick(clickX, clickY, container) {
        for (const constellation of this.constellations) {
            for (const star of constellation.stars) {
                const dx = clickX - star[0];
                const dy = clickY - star[1];
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 8) {
                    this.selectedConstellation = constellation;
                    this.drawSky();

                    // Update info panel
                    const infoPanel = container.querySelector('div[style*="min-height: 60px"]');
                    if (infoPanel) {
                        infoPanel.innerHTML = `
                            <div>
                                <h4 style="font-size: 10px; color: #ffd700; margin-bottom: 8px;">
                                    ✨ ${this.selectedConstellation.name}
                                </h4>
                                <p style="line-height: 14px; opacity: 0.9;">
                                    ${this.selectedConstellation.lore}
                                </p>
                            </div>
                        `;
                    }

                    window.notifications.add({
                        message: `Constellation discovered: ${constellation.name}`,
                        duration: 3000
                    });

                    return;
                }
            }
        }
    }
}
