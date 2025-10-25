// ARCANUX OS - Ambient Sound Player

class SoundPlayer {
    constructor() {
        this.isPlaying = false;
        this.volume = 0.3;
        this.audioContext = null;
        this.oscillator = null;
        this.gainNode = null;
    }

    render() {
        return `
            <div style="text-align: center;">
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px;">
                    🎵 Ambient Sound Control
                </h3>

                <div style="margin: 24px 0;">
                    <button id="toggle-sound" class="spell-nav-btn" style="padding: 16px 32px;">
                        ${this.isPlaying ? '⏸️ Pause' : '▶️ Play'} Ambient Music
                    </button>
                </div>

                <div class="setting-item" style="margin: 16px 0;">
                    <span class="setting-label">Volume</span>
                    <input type="range"
                           class="orb-slider"
                           id="sound-volume"
                           min="0"
                           max="100"
                           value="${this.volume * 100}">
                    <span style="margin-left: 8px; font-size: 8px;">${Math.round(this.volume * 100)}%</span>
                </div>

                <div style="margin-top: 24px; padding: 16px; background: rgba(109, 76, 154, 0.2); font-size: 8px;">
                    <p style="margin-bottom: 8px;">🎼 Available Tracks:</p>
                    <p style="opacity: 0.7;">• Mystical Ambience (Generative)</p>
                    <p style="opacity: 0.7;">• Tower Chimes</p>
                    <p style="opacity: 0.7;">• Cosmic Resonance</p>
                </div>

                <p style="font-size: 8px; margin-top: 16px; opacity: 0.6;">
                    Note: Sound is generated using Web Audio API
                </p>
            </div>
        `;
    }

    attachEvents(container) {
        const toggleBtn = container.querySelector('#toggle-sound');
        const volumeSlider = container.querySelector('#sound-volume');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                if (this.isPlaying) {
                    this.pause();
                } else {
                    this.play();
                }
                // Re-render to update button text
                container.innerHTML = this.render();
                this.attachEvents(container);
            });
        }

        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                this.volume = e.target.value / 100;
                if (this.gainNode) {
                    this.gainNode.gain.value = this.volume;
                }
                const display = volumeSlider.nextElementSibling;
                if (display) {
                    display.textContent = `${e.target.value}%`;
                }
            });
        }
    }

    play() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        // Create ambient drone sound
        this.oscillator = this.audioContext.createOscillator();
        this.gainNode = this.audioContext.createGain();

        this.oscillator.type = 'sine';
        this.oscillator.frequency.setValueAtTime(110, this.audioContext.currentTime); // A2 note

        this.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        this.gainNode.gain.linearRampToValueAtTime(this.volume, this.audioContext.currentTime + 2);

        this.oscillator.connect(this.gainNode);
        this.gainNode.connect(this.audioContext.destination);

        this.oscillator.start();
        this.isPlaying = true;

        // Add subtle frequency modulation
        setInterval(() => {
            if (this.oscillator && this.isPlaying) {
                const variation = Math.random() * 2 - 1;
                this.oscillator.frequency.setValueAtTime(
                    110 + variation,
                    this.audioContext.currentTime
                );
            }
        }, 3000);

        window.notifications.add({
            message: 'Ambient music started',
            duration: 2000
        });
    }

    pause() {
        if (this.oscillator) {
            this.gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 1);
            setTimeout(() => {
                if (this.oscillator) {
                    this.oscillator.stop();
                    this.oscillator = null;
                }
            }, 1000);
        }
        this.isPlaying = false;

        window.notifications.add({
            message: 'Ambient music paused',
            duration: 2000
        });
    }
}
