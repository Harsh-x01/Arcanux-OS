// ARCANUX OS - Mystical Clock Widget

class MysticalClock {
    constructor() {
        this.element = null;
        this.createWidget();
        this.update();
        setInterval(() => this.update(), 1000);
    }

    createWidget() {
        this.element = document.createElement('div');
        this.element.id = 'mystical-clock';
        this.element.className = 'desktop-widget';
        this.element.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 70px;
            height: 112px;
            z-index: 5;
        `;

        // Create SVG hourglass
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '70');
        svg.setAttribute('height', '98');
        svg.setAttribute('viewBox', '0 0 100 140');
        svg.style.cssText = `
            filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.4));
        `;

        // Hourglass frame (outline)
        const frame = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        frame.setAttribute('d', `
            M 20 5
            L 80 5
            L 80 15
            L 55 45
            L 55 95
            L 80 125
            L 80 135
            L 20 135
            L 20 125
            L 45 95
            L 45 45
            L 20 15
            Z
        `);
        frame.setAttribute('fill', 'none');
        frame.setAttribute('stroke', '#ffd700');
        frame.setAttribute('stroke-width', '3');
        frame.style.filter = 'drop-shadow(0 0 4px #ffd700)';

        // Top bulb background (glass)
        this.topGlass = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        this.topGlass.setAttribute('d', `
            M 23 10
            L 77 10
            L 77 12
            L 53 43
            L 47 43
            L 23 12
            Z
        `);
        this.topGlass.setAttribute('fill', 'rgba(45, 27, 78, 0.4)');

        // Bottom bulb background (glass)
        this.bottomGlass = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        this.bottomGlass.setAttribute('d', `
            M 47 97
            L 53 97
            L 77 128
            L 77 130
            L 23 130
            L 23 128
            Z
        `);
        this.bottomGlass.setAttribute('fill', 'rgba(45, 27, 78, 0.4)');

        // Top sand
        this.topSand = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        this.topSand.setAttribute('fill', '#ffd700');
        this.topSand.style.filter = 'drop-shadow(0 0 4px #ffd700)';

        // Bottom sand
        this.bottomSand = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        this.bottomSand.setAttribute('fill', '#00d4aa');
        this.bottomSand.style.filter = 'drop-shadow(0 0 4px #00d4aa)';

        // Falling sand particles
        this.fallingParticles = document.createElementNS('http://www.w3.org/2000/svg', 'g');

        // Time display
        this.timeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        this.timeText.setAttribute('x', '50');
        this.timeText.setAttribute('y', '75');
        this.timeText.setAttribute('text-anchor', 'middle');
        this.timeText.setAttribute('fill', '#ffd700');
        this.timeText.setAttribute('font-size', '7');
        this.timeText.setAttribute('font-family', 'Press Start 2P, monospace');
        this.timeText.style.filter = 'drop-shadow(0 0 2px #ffd700)';

        // Assemble SVG
        svg.appendChild(this.topGlass);
        svg.appendChild(this.bottomGlass);
        svg.appendChild(this.bottomSand);
        svg.appendChild(this.topSand);
        svg.appendChild(this.fallingParticles);
        svg.appendChild(frame);
        svg.appendChild(this.timeText);

        // Day/Night toggle button below hourglass
        this.toggleBtn = document.createElement('button');
        this.toggleBtn.id = 'toggle-day-night';
        this.toggleBtn.style.cssText = `
            position: absolute;
            bottom: -22px;
            left: 50%;
            transform: translateX(-50%);
            width: 65px;
            padding: 3px;
            background: rgba(45, 27, 78, 0.9);
            border: 2px solid #ffd700;
            border-radius: 10px;
            color: #f0e6ff;
            font-family: 'Press Start 2P', monospace;
            font-size: 5px;
            cursor: pointer;
            box-shadow: 0 0 8px rgba(255, 215, 0, 0.4);
            transition: all 0.3s ease;
        `;

        this.element.appendChild(svg);
        this.element.appendChild(this.toggleBtn);

        document.getElementById('desktop-screen').appendChild(this.element);
    }

    update() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        // Calculate sand progress (based on seconds in current minute)
        const progress = seconds / 60; // 0 to 1 over one minute

        // Top sand shrinks as bottom sand grows
        const topHeight = 33 * (1 - progress); // Max 33 units
        const bottomHeight = 33 * progress; // Max 33 units

        // Update top sand (golden, draining)
        const topY = 10 + (33 - topHeight);
        const topWidth = 54 * (1 - progress * 0.5); // Gets narrower
        this.topSand.setAttribute('d', `
            M ${50 - topWidth/2} ${topY}
            L ${50 + topWidth/2} ${topY}
            L ${53} ${43}
            L ${47} ${43}
            Z
        `);

        // Update bottom sand (teal, filling)
        const bottomY = 130 - bottomHeight;
        const bottomWidth = 54 * (progress * 0.5); // Gets wider
        this.bottomSand.setAttribute('d', `
            M ${47} ${97}
            L ${53} ${97}
            L ${50 + bottomWidth/2} ${bottomY}
            L ${50 - bottomWidth/2} ${bottomY}
            Z
        `);

        // Create falling sand particles
        this.fallingParticles.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const particle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            const offset = (Math.sin(Date.now() / 200 + i) * 2);
            particle.setAttribute('cx', 50 + offset);
            particle.setAttribute('cy', 45 + (i * 15) + ((Date.now() / 100) % 50));
            particle.setAttribute('r', '1');
            particle.setAttribute('fill', '#ffd700');
            particle.setAttribute('opacity', '0.8');
            this.fallingParticles.appendChild(particle);
        }

        // Update time display
        const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        this.timeText.textContent = timeStr;

        // Update colors based on mode
        const currentMode = window.renderer && window.renderer.isNightMode;
        this.timeText.setAttribute('fill', currentMode ? '#ffd700' : '#00d4aa');

        // Update toggle button
        this.toggleBtn.textContent = currentMode ? '☀️ Day' : '🌙 Night';
        this.toggleBtn.style.borderColor = currentMode ? '#ffd700' : '#00d4aa';

        // Attach toggle button event (only once)
        if (!this.toggleBtn.hasListener) {
            this.toggleBtn.addEventListener('click', () => {
                if (window.renderer) {
                    window.renderer.toggleDayNight();
                    this.update(); // Re-render to update button
                }
            });
            this.toggleBtn.hasListener = true;
        }
    }
}
