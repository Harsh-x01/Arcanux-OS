// ARCANUX OS - Idle/Screensaver Mode

class Screensaver {
    constructor() {
        this.isActive = false;
        this.idleTime = 0;
        this.idleThreshold = 120000; // 2 minutes
        this.element = null;
        this.animationFrame = null;
        this.scene = 0;

        this.startIdleTimer();
    }

    startIdleTimer() {
        // Reset idle timer on any activity
        document.addEventListener('mousemove', () => this.resetIdle());
        document.addEventListener('keypress', () => this.resetIdle());
        document.addEventListener('click', () => this.resetIdle());

        // Check idle time every second
        setInterval(() => {
            const settings = Utils.storage.get('settings', {});
            if (settings.screensaverEnabled !== false) {
                this.idleTime += 1000;

                if (this.idleTime >= this.idleThreshold && !this.isActive) {
                    this.activate();
                }
            }
        }, 1000);
    }

    resetIdle() {
        this.idleTime = 0;
        if (this.isActive) {
            this.deactivate();
        }
    }

    activate() {
        this.isActive = true;
        this.createScreensaver();
        this.animate();

        window.notifications.add({
            message: 'Entering meditation mode...',
            duration: 2000
        });
    }

    deactivate() {
        this.isActive = false;
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
    }

    createScreensaver() {
        this.element = document.createElement('div');
        this.element.id = 'screensaver';
        this.element.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #0a0515;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            cursor: pointer;
        `;

        this.element.addEventListener('click', () => this.resetIdle());

        document.body.appendChild(this.element);
    }

    animate() {
        if (!this.isActive || !this.element) return;

        const time = Date.now() / 1000;

        // Cycle through scenes
        this.scene = Math.floor(time / 10) % 3;

        if (this.scene === 0) {
            this.renderFloatingOrbs(time);
        } else if (this.scene === 1) {
            this.renderStarField(time);
        } else {
            this.renderRunes(time);
        }

        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    renderFloatingOrbs(time) {
        this.element.innerHTML = `
            <div style="position: relative; width: 400px; height: 400px;">
                ${[...Array(5)].map((_, i) => {
                    const x = 200 + Math.cos(time + i) * 150;
                    const y = 200 + Math.sin(time * 0.8 + i) * 150;
                    const scale = 0.5 + Math.sin(time * 2 + i) * 0.3;
                    return `
                        <div style="
                            position: absolute;
                            left: ${x}px;
                            top: ${y}px;
                            width: 32px;
                            height: 32px;
                            background: radial-gradient(circle, rgba(157, 127, 232, 0.8), transparent);
                            border-radius: 50%;
                            transform: translate(-50%, -50%) scale(${scale});
                        "></div>
                    `;
                }).join('')}
            </div>
            <div style="
                margin-top: 32px;
                font-size: 12px;
                color: #9d7fe8;
                font-family: 'Press Start 2P', monospace;
                opacity: ${0.5 + Math.sin(time) * 0.3};
            ">
                Meditating on the cosmos...
            </div>
            <div style="
                margin-top: 16px;
                font-size: 8px;
                color: #6b4c9a;
                font-family: 'Press Start 2P', monospace;
            ">
                Click anywhere to return
            </div>
        `;
    }

    renderStarField(time) {
        const stars = [...Array(50)].map((_, i) => {
            const x = (time * 20 + i * 50) % window.innerWidth;
            const y = (i * 30) % window.innerHeight;
            const brightness = 0.3 + Math.sin(time * 2 + i) * 0.3;
            return `
                <div style="
                    position: absolute;
                    left: ${x}px;
                    top: ${y}px;
                    width: 2px;
                    height: 2px;
                    background: white;
                    opacity: ${brightness};
                "></div>
            `;
        }).join('');

        this.element.innerHTML = `
            <div style="position: absolute; width: 100%; height: 100%;">
                ${stars}
            </div>
            <div style="
                position: relative;
                font-size: 12px;
                color: #ffd700;
                font-family: 'Press Start 2P', monospace;
                opacity: ${0.5 + Math.sin(time) * 0.3};
            ">
                Traveling through the astral plane...
            </div>
            <div style="
                margin-top: 16px;
                font-size: 8px;
                color: #6b4c9a;
                font-family: 'Press Start 2P', monospace;
            ">
                Click anywhere to return
            </div>
        `;
    }

    renderRunes(time) {
        const runes = ['✦', '✧', '⚡', '🔮', '✨', '🌙', '⭐'];
        this.element.innerHTML = `
            <div style="position: relative; width: 400px; height: 400px;">
                ${[...Array(7)].map((_, i) => {
                    const angle = (time + i * Math.PI / 3.5);
                    const radius = 150;
                    const x = 200 + Math.cos(angle) * radius;
                    const y = 200 + Math.sin(angle) * radius;
                    const opacity = 0.5 + Math.sin(time * 2 + i) * 0.3;
                    const rotation = time * 50 + i * 30;
                    return `
                        <div style="
                            position: absolute;
                            left: ${x}px;
                            top: ${y}px;
                            font-size: 32px;
                            transform: translate(-50%, -50%) rotate(${rotation}deg);
                            opacity: ${opacity};
                        ">
                            ${runes[i]}
                        </div>
                    `;
                }).join('')}
            </div>
            <div style="
                margin-top: 32px;
                font-size: 12px;
                color: #00d4aa;
                font-family: 'Press Start 2P', monospace;
                opacity: ${0.5 + Math.sin(time) * 0.3};
            ">
                Channeling ancient energies...
            </div>
            <div style="
                margin-top: 16px;
                font-size: 8px;
                color: #6b4c9a;
                font-family: 'Press Start 2P', monospace;
            ">
                Click anywhere to return
            </div>
        `;
    }
}
