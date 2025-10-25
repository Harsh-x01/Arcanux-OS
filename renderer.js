// ARCANUX OS - Canvas Renderer

class Renderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');

        // Disable image smoothing for pixel-perfect rendering
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.mozImageSmoothingEnabled = false;
        this.ctx.webkitImageSmoothingEnabled = false;
        this.ctx.msImageSmoothingEnabled = false;

        this.width = this.canvas.width;
        this.height = this.canvas.height;

        this.animations = [];

        // Day/Night mode
        this.isNightMode = Utils.storage.get('night_mode', true);
        this.isTransitioning = false;
        this.transitionProgress = 0;
        this.transitionDuration = 3000; // 3 seconds
        this.transitionStartTime = 0;
        this.celestialY = 80; // Y position of sun/moon
    }

    toggleDayNight() {
        if (this.isTransitioning) return; // Prevent multiple transitions

        this.isTransitioning = true;
        this.transitionStartTime = Date.now();
        this.transitionProgress = 0;

        // Notify about transition
        window.notifications.add({
            message: this.isNightMode ? '🌅 Sunrise beginning...' : '🌆 Sunset beginning...',
            duration: 2000
        });

        // Start transition animation
        this.animateTransition();
    }

    animateTransition() {
        if (!this.isTransitioning) return;

        const elapsed = Date.now() - this.transitionStartTime;
        this.transitionProgress = Math.min(elapsed / this.transitionDuration, 1);

        if (this.transitionProgress >= 1) {
            // Transition complete
            this.isTransitioning = false;
            this.isNightMode = !this.isNightMode;
            Utils.storage.set('night_mode', this.isNightMode);
            this.transitionProgress = 0;

            window.notifications.add({
                message: this.isNightMode ? '🌙 Night has fallen!' : '☀️ Day has arrived!',
                duration: 2000
            });

            // Update owl state
            if (window.familiar && window.familiar.updateDayNightState) {
                window.familiar.updateDayNightState(this.isNightMode);
            }
        } else {
            // Continue animation
            requestAnimationFrame(() => this.animateTransition());
        }
    }

    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }

    // Draw background with gradient
    drawBackground(screen) {
        if (screen === 'boot') {
            this.ctx.fillStyle = '#1a0f2e';
            this.ctx.fillRect(0, 0, this.width, this.height);
        } else if (screen === 'desktop') {
            this.drawMagicalScenery();
            this.drawMysticalElements();
        }
    }

    // Draw magical scenery background
    drawMagicalScenery() {
        const time = Date.now() / 1000;

        if (this.isTransitioning) {
            this.drawTransitionScene(time);
        } else if (this.isNightMode) {
            this.drawNightScene(time);
        } else {
            this.drawDayScene(time);
        }
    }

    // Draw transition between day and night
    drawTransitionScene(time) {
        const progress = this.transitionProgress;
        const isToDay = this.isNightMode; // Currently night, going to day

        // Interpolate sky colors
        if (isToDay) {
            // Night to Day transition
            const r = Math.floor(10 + (135 - 10) * progress);
            const g = Math.floor(5 + (206 - 5) * progress);
            const b = Math.floor(21 + (235 - 21) * progress);

            const skyGradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
            skyGradient.addColorStop(0, `rgb(${r}, ${g}, ${b})`);
            skyGradient.addColorStop(0.5, `rgb(${r - 10}, ${g - 10}, ${b - 20})`);
            skyGradient.addColorStop(1, `rgb(${r - 30}, ${g - 30}, ${b - 40})`);
            this.ctx.fillStyle = skyGradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        } else {
            // Day to Night transition
            const r = Math.floor(135 - (135 - 10) * progress);
            const g = Math.floor(206 - (206 - 5) * progress);
            const b = Math.floor(235 - (235 - 21) * progress);

            const skyGradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
            skyGradient.addColorStop(0, `rgb(${r}, ${g}, ${b})`);
            skyGradient.addColorStop(0.5, `rgb(${r - 10}, ${g - 10}, ${b - 20})`);
            skyGradient.addColorStop(1, `rgb(${r - 30}, ${g - 30}, ${b - 40})`);
            this.ctx.fillStyle = skyGradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        // Draw fading stars during night to day
        if (isToDay && progress < 0.5) {
            this.drawStars(time, 1 - (progress * 2));
        }

        // Draw appearing stars during day to night
        if (!isToDay && progress > 0.5) {
            this.drawStars(time, (progress - 0.5) * 2);
        }

        // Draw static scenery elements with interpolated colors
        this.drawMountains(!isToDay);
        this.drawFloatingIsland(120, 320, 80, 40, time * 0.3, !isToDay);
        this.drawFloatingIsland(480, 280, 100, 50, time * 0.3 + 1, !isToDay);
        this.drawTower(300, 380, time, !isToDay);
        this.drawClouds(time, !isToDay);

        // Animate celestial bodies from opposite sides
        const moonX = 560; // Moon on the right
        const sunX = 80;   // Sun on the left
        const startY = 80;
        const endY = 480; // Below screen

        if (isToDay) {
            // Moon setting on right, Sun rising on left
            const moonY = startY + (endY - startY) * progress;
            const sunY = endY - (endY - startY) * progress;

            // Draw moon going down on right
            if (moonY < 400) {
                this.drawMoon(moonX, moonY, 40, time, 1 - progress);
            }

            // Draw sun coming up on left
            if (sunY < 400) {
                this.drawSun(sunX, sunY, 35, time, progress);
            }
        } else {
            // Sun setting on left, Moon rising on right
            const sunY = startY + (endY - startY) * progress;
            const moonY = endY - (endY - startY) * progress;

            // Draw sun going down on left
            if (sunY < 400) {
                this.drawSun(sunX, sunY, 35, time, 1 - progress);
            }

            // Draw moon coming up on right
            if (moonY < 400) {
                this.drawMoon(moonX, moonY, 40, time, progress);
            }
        }

        // Draw birds fading in/out
        if (isToDay && progress > 0.7) {
            // Birds appear near end of sunrise
            this.drawBirds(time, (progress - 0.7) / 0.3);
        } else if (!isToDay && progress < 0.3) {
            // Birds disappear early in sunset
            this.drawBirds(time, 1 - (progress / 0.3));
        }
    }

    // Night scene
    drawNightScene(time) {
        // Night sky gradient
        const skyGradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        skyGradient.addColorStop(0, '#0a0515');
        skyGradient.addColorStop(0.5, '#1a0f2e');
        skyGradient.addColorStop(1, '#2d1b4e');
        this.ctx.fillStyle = skyGradient;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Stars
        this.drawStars(time);

        // Distant mountains
        this.drawMountains(true);

        // Floating islands
        this.drawFloatingIsland(120, 320, 80, 40, time * 0.3, true);
        this.drawFloatingIsland(480, 280, 100, 50, time * 0.3 + 1, true);

        // Mystical tower
        this.drawTower(300, 380, time, true);

        // Magical clouds
        this.drawClouds(time, true);

        // Moon
        this.drawMoon(560, 80, 40, time);
    }

    // Day scene
    drawDayScene(time) {
        // Day sky gradient
        const skyGradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        skyGradient.addColorStop(0, '#87ceeb');
        skyGradient.addColorStop(0.5, '#5fb3e8');
        skyGradient.addColorStop(1, '#4a9fd8');
        this.ctx.fillStyle = skyGradient;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Distant mountains
        this.drawMountains(false);

        // Floating islands
        this.drawFloatingIsland(120, 320, 80, 40, time * 0.3, false);
        this.drawFloatingIsland(480, 280, 100, 50, time * 0.3 + 1, false);

        // Mystical tower
        this.drawTower(300, 380, time, false);

        // Magical clouds
        this.drawClouds(time, false);

        // Sun
        this.drawSun(80, 80, 35, time);

        // Birds
        this.drawBirds(time);
    }

    // Draw twinkling stars
    drawStars(time, opacity = 1) {
        const stars = [
            [50, 40], [120, 30], [200, 60], [280, 20], [350, 50],
            [420, 35], [500, 45], [580, 25], [100, 100], [450, 80],
            [30, 120], [600, 100], [150, 150], [400, 140], [250, 110]
        ];

        stars.forEach(([x, y], i) => {
            const twinkle = (0.3 + Math.sin(time * 2 + i * 0.5) * 0.3) * opacity;
            this.ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
            this.ctx.fillRect(x, y, 2, 2);

            // Occasional bright stars
            if (i % 3 === 0) {
                this.ctx.fillStyle = `rgba(157, 127, 232, ${twinkle * 0.5})`;
                this.ctx.fillRect(x - 1, y, 1, 1);
                this.ctx.fillRect(x + 2, y, 1, 1);
                this.ctx.fillRect(x, y - 1, 1, 1);
                this.ctx.fillRect(x, y + 2, 1, 1);
            }
        });
    }

    // Draw distant mountains
    drawMountains(isNight) {
        if (isNight) {
            // Far mountains (night)
            this.ctx.fillStyle = '#1a0f3e';
            this.ctx.beginPath();
            this.ctx.moveTo(0, 400);
            this.ctx.lineTo(100, 350);
            this.ctx.lineTo(200, 380);
            this.ctx.lineTo(300, 340);
            this.ctx.lineTo(400, 370);
            this.ctx.lineTo(500, 350);
            this.ctx.lineTo(640, 380);
            this.ctx.lineTo(640, 480);
            this.ctx.lineTo(0, 480);
            this.ctx.closePath();
            this.ctx.fill();

            // Nearer mountains (night)
            this.ctx.fillStyle = '#2d1b4e';
            this.ctx.beginPath();
            this.ctx.moveTo(0, 420);
            this.ctx.lineTo(80, 390);
            this.ctx.lineTo(160, 410);
            this.ctx.lineTo(240, 380);
            this.ctx.lineTo(320, 400);
            this.ctx.lineTo(400, 385);
            this.ctx.lineTo(480, 405);
            this.ctx.lineTo(560, 395);
            this.ctx.lineTo(640, 410);
            this.ctx.lineTo(640, 480);
            this.ctx.lineTo(0, 480);
            this.ctx.closePath();
            this.ctx.fill();
        } else {
            // Far mountains (day)
            this.ctx.fillStyle = '#6b8e9f';
            this.ctx.beginPath();
            this.ctx.moveTo(0, 400);
            this.ctx.lineTo(100, 350);
            this.ctx.lineTo(200, 380);
            this.ctx.lineTo(300, 340);
            this.ctx.lineTo(400, 370);
            this.ctx.lineTo(500, 350);
            this.ctx.lineTo(640, 380);
            this.ctx.lineTo(640, 480);
            this.ctx.lineTo(0, 480);
            this.ctx.closePath();
            this.ctx.fill();

            // Nearer mountains (day)
            this.ctx.fillStyle = '#4a6f82';
            this.ctx.beginPath();
            this.ctx.moveTo(0, 420);
            this.ctx.lineTo(80, 390);
            this.ctx.lineTo(160, 410);
            this.ctx.lineTo(240, 380);
            this.ctx.lineTo(320, 400);
            this.ctx.lineTo(400, 385);
            this.ctx.lineTo(480, 405);
            this.ctx.lineTo(560, 395);
            this.ctx.lineTo(640, 410);
            this.ctx.lineTo(640, 480);
            this.ctx.lineTo(0, 480);
            this.ctx.closePath();
            this.ctx.fill();
        }
    }

    // Draw floating island
    drawFloatingIsland(x, y, w, h, offset, isNight) {
        const bob = Math.sin(offset) * 4;
        const yPos = y + bob;

        if (isNight) {
            // Island base (darker - night)
            this.ctx.fillStyle = '#3a2858';
            this.ctx.fillRect(x, yPos, w, h);

            // Island top (grass/surface)
            this.ctx.fillStyle = '#4a3868';
            this.ctx.fillRect(x, yPos, w, 8);

            // Rocks hanging below
            this.ctx.fillStyle = '#2a1848';
            this.ctx.fillRect(x + 10, yPos + h, w - 20, 4);
            this.ctx.fillRect(x + 20, yPos + h + 4, w - 40, 2);

            // Glowing crystals on island
            const glowIntensity = 0.5 + Math.sin(offset * 2) * 0.3;
            this.ctx.fillStyle = `rgba(0, 212, 170, ${glowIntensity})`;
            this.ctx.fillRect(x + 20, yPos - 8, 4, 8);
            this.ctx.fillRect(x + w - 24, yPos - 6, 4, 6);
        } else {
            // Island base (day)
            this.ctx.fillStyle = '#5a8a6a';
            this.ctx.fillRect(x, yPos, w, h);

            // Island top (bright grass)
            this.ctx.fillStyle = '#7aba7a';
            this.ctx.fillRect(x, yPos, w, 8);

            // Rocks hanging below
            this.ctx.fillStyle = '#4a6a5a';
            this.ctx.fillRect(x + 10, yPos + h, w - 20, 4);
            this.ctx.fillRect(x + 20, yPos + h + 4, w - 40, 2);

            // Trees on island
            this.ctx.fillStyle = '#2a5a3a';
            this.ctx.fillRect(x + 20, yPos - 12, 6, 12);
            this.ctx.fillRect(x + w - 26, yPos - 10, 6, 10);
        }
    }

    // Draw mystical tower
    drawTower(x, y, time, isNight) {
        if (isNight) {
            // Tower base (night)
            this.ctx.fillStyle = '#4a3868';
            this.ctx.fillRect(x - 16, y, 32, 100);

            // Tower windows (glowing)
            const windowGlow = 0.5 + Math.sin(time) * 0.3;
            this.ctx.fillStyle = `rgba(255, 215, 0, ${windowGlow})`;
            this.ctx.fillRect(x - 8, y + 20, 6, 8);
            this.ctx.fillRect(x + 2, y + 20, 6, 8);
            this.ctx.fillRect(x - 8, y + 50, 6, 8);
            this.ctx.fillRect(x + 2, y + 50, 6, 8);
            this.ctx.fillRect(x - 8, y + 80, 6, 8);
            this.ctx.fillRect(x + 2, y + 80, 6, 8);

            // Tower top (pointed)
            this.ctx.fillStyle = '#6b4c9a';
            this.ctx.beginPath();
            this.ctx.moveTo(x, y - 20);
            this.ctx.lineTo(x - 20, y);
            this.ctx.lineTo(x + 20, y);
            this.ctx.closePath();
            this.ctx.fill();

            // Magical beam from top
            this.ctx.fillStyle = `rgba(157, 127, 232, ${0.2 + Math.sin(time * 2) * 0.1})`;
            this.ctx.fillRect(x - 2, y - 60, 4, 40);
        } else {
            // Tower base (day - stone)
            this.ctx.fillStyle = '#8a9aaa';
            this.ctx.fillRect(x - 16, y, 32, 100);

            // Tower windows (bright)
            this.ctx.fillStyle = '#ffd700';
            this.ctx.fillRect(x - 8, y + 20, 6, 8);
            this.ctx.fillRect(x + 2, y + 20, 6, 8);
            this.ctx.fillRect(x - 8, y + 50, 6, 8);
            this.ctx.fillRect(x + 2, y + 50, 6, 8);
            this.ctx.fillRect(x - 8, y + 80, 6, 8);
            this.ctx.fillRect(x + 2, y + 80, 6, 8);

            // Tower top (blue roof)
            this.ctx.fillStyle = '#4a6a9a';
            this.ctx.beginPath();
            this.ctx.moveTo(x, y - 20);
            this.ctx.lineTo(x - 20, y);
            this.ctx.lineTo(x + 20, y);
            this.ctx.closePath();
            this.ctx.fill();

            // Flag at top
            this.ctx.fillStyle = '#ff6a6a';
            this.ctx.fillRect(x - 1, y - 30, 2, 10);
            const flagWave = Math.sin(time * 3) * 2;
            this.ctx.fillRect(x + 1, y - 28, 8 + flagWave, 6);
        }
    }

    // Draw drifting clouds
    drawClouds(time, isNight) {
        const cloud1X = ((time * 10) % 700) - 60;
        const cloud2X = ((time * 15) % 700) - 60;

        if (isNight) {
            this.drawCloud(cloud1X, 100, 0.15, true);
            this.drawCloud(cloud2X, 180, 0.1, true);
        } else {
            this.drawCloud(cloud1X, 100, 0.4, false);
            this.drawCloud(cloud2X, 180, 0.35, false);
            this.drawCloud(((time * 12) % 700) - 60, 140, 0.3, false);
        }
    }

    // Draw single cloud
    drawCloud(x, y, alpha, isNight) {
        if (isNight) {
            this.ctx.fillStyle = `rgba(109, 76, 154, ${alpha})`;
        } else {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        }
        this.ctx.fillRect(x, y, 40, 8);
        this.ctx.fillRect(x + 8, y - 8, 24, 8);
        this.ctx.fillRect(x + 12, y - 16, 16, 8);
    }

    // Draw sun
    drawSun(x, y, radius, time, opacity = 1) {
        // Sun body
        this.ctx.fillStyle = `rgba(255, 215, 0, ${opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Sun rays (rotating)
        const rotation = time * 0.2;
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI / 4) + rotation;
            const rayLength = 12 + Math.sin(time * 2 + i) * 3;
            const x1 = x + Math.cos(angle) * (radius + 2);
            const y1 = y + Math.sin(angle) * (radius + 2);
            const x2 = x + Math.cos(angle) * (radius + rayLength);
            const y2 = y + Math.sin(angle) * (radius + rayLength);

            this.ctx.fillStyle = `rgba(255, 165, 0, ${opacity})`;
            this.ctx.fillRect(x1 - 2, y1 - 2, 4, 4);
            this.ctx.fillRect(x2 - 1, y2 - 1, 3, 3);
        }

        // Sun glow
        this.ctx.fillStyle = `rgba(255, 215, 0, ${(0.2 + Math.sin(time * 0.5) * 0.1) * opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius + 10, 0, Math.PI * 2);
        this.ctx.fill();
    }

    // Draw birds
    drawBirds(time, opacity = 1) {
        const birds = [
            { x: (time * 30) % 700 - 60, y: 120 },
            { x: (time * 25) % 700 - 60, y: 140 },
            { x: (time * 35) % 700 - 60, y: 100 }
        ];

        birds.forEach((bird, i) => {
            const flap = Math.sin(time * 5 + i) > 0;
            this.ctx.fillStyle = `rgba(42, 42, 42, ${opacity})`;

            if (flap) {
                // Wings up
                this.ctx.fillRect(bird.x - 4, bird.y - 1, 3, 1);
                this.ctx.fillRect(bird.x + 1, bird.y - 1, 3, 1);
                this.ctx.fillRect(bird.x, bird.y, 1, 1);
            } else {
                // Wings down
                this.ctx.fillRect(bird.x - 4, bird.y + 1, 3, 1);
                this.ctx.fillRect(bird.x + 1, bird.y + 1, 3, 1);
                this.ctx.fillRect(bird.x, bird.y, 1, 1);
            }
        });
    }

    // Draw moon
    drawMoon(x, y, radius, time, opacity = 1) {
        // Moon body
        this.ctx.fillStyle = `rgba(240, 230, 208, ${opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Moon craters
        this.ctx.fillStyle = `rgba(208, 198, 176, ${opacity})`;
        this.ctx.fillRect(x - 10, y - 10, 8, 8);
        this.ctx.fillRect(x + 5, y + 5, 6, 6);
        this.ctx.fillRect(x - 15, y + 8, 5, 5);

        // Moon glow
        this.ctx.fillStyle = `rgba(240, 230, 208, ${(0.1 + Math.sin(time * 0.5) * 0.05) * opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius + 8, 0, Math.PI * 2);
        this.ctx.fill();
    }

    // Draw ambient mystical elements on desktop
    drawMysticalElements() {
        const time = Date.now() / 1000;

        // Floating particles
        for (let i = 0; i < 20; i++) {
            const x = (i * 50 + Math.sin(time + i) * 20) % this.width;
            const y = (i * 30 + Math.cos(time * 0.5 + i) * 30) % this.height;
            const size = 1 + Math.sin(time * 2 + i) * 0.5;

            this.ctx.fillStyle = `rgba(157, 127, 232, ${0.3 + Math.sin(time * 2 + i) * 0.2})`;
            this.ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(size), Math.floor(size));
        }

        // Arcane sigils in corners
        this.drawSigil(32, 32, time);
        this.drawSigil(this.width - 48, 32, time + 1);
        this.drawSigil(32, this.height - 48, time + 2);
        this.drawSigil(this.width - 48, this.height - 48, time + 3);
    }

    // Draw a mystical sigil
    drawSigil(x, y, time) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(time * 0.1);

        const alpha = 0.15 + Math.sin(time) * 0.1;
        this.ctx.strokeStyle = `rgba(255, 215, 0, ${alpha})`;
        this.ctx.lineWidth = 1;

        // Draw pentagram-like shape
        this.ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
            const px = Math.cos(angle) * 16;
            const py = Math.sin(angle) * 16;
            if (i === 0) {
                this.ctx.moveTo(px, py);
            } else {
                this.ctx.lineTo(px, py);
            }
        }
        this.ctx.closePath();
        this.ctx.stroke();

        this.ctx.restore();
    }

    // Animation loop
    animate() {
        this.clear();

        // Draw based on current screen
        if (window.currentScreen === 'boot') {
            this.drawBackground('boot');
        } else if (window.currentScreen === 'desktop') {
            this.drawBackground('desktop');
        }

        requestAnimationFrame(() => this.animate());
    }

    start() {
        this.animate();
    }
}
