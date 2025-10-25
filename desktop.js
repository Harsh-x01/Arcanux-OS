// ARCANUX OS - Desktop Manager

class Desktop {
    constructor() {
        this.element = document.getElementById('desktop-screen');
        this.iconsContainer = document.getElementById('desktop-icons');
        this.windowsContainer = document.getElementById('windows-container');
        this.windows = [];
        this.zIndexCounter = 100;

        this.apps = [
            { id: 'spellbook', name: 'Spellbook', icon: '📖', component: null },
            { id: 'archive', name: 'Archive', icon: '📜', component: null },
            { id: 'quests', name: 'Quests', icon: '⚔️', component: null },
            { id: 'spellcasting', name: 'Spell Casting', icon: '✨', component: null },
            { id: 'alchemy', name: 'Alchemy', icon: '⚗️', component: null },
            { id: 'constellation', name: 'Star Map', icon: '⭐', component: null },
            { id: 'calculator', name: 'Calculator', icon: '🔢', component: null },
            { id: 'terminal', name: 'Terminal', icon: '⌨️', component: null },
            { id: 'calendar', name: 'Calendar', icon: '📅', component: null },
            { id: 'achievements', name: 'Achievements', icon: '🏆', component: null },
            { id: 'themes', name: 'Themes', icon: '🎨', component: null },
            { id: 'soundplayer', name: 'Music', icon: '🎵', component: null },
            { id: 'settings', name: 'Settings', icon: '⚙️', component: null }
        ];

        this.initializeIcons();
    }

    show() {
        window.currentScreen = 'desktop';
        this.element.classList.add('active');
    }

    initializeIcons() {
        this.apps.forEach((app, index) => {
            const icon = this.createIcon(app, index);
            this.iconsContainer.appendChild(icon);
        });
    }

    createIcon(app, index) {
        const icon = document.createElement('div');
        icon.className = 'desktop-icon';
        icon.dataset.appId = app.id;

        // Magical circular arrangement
        const totalIcons = this.apps.length;
        const radius = 180; // Distance from center
        const centerX = 320; // Center of 640px width
        const centerY = 240; // Center of 480px height
        const angle = (index / totalIcons) * Math.PI * 2 - Math.PI / 2; // Start at top

        const x = centerX + Math.cos(angle) * radius - 32; // -32 to center icon
        const y = centerY + Math.sin(angle) * radius - 40; // -40 to center icon

        icon.style.left = `${x}px`;
        icon.style.top = `${y}px`;
        icon.style.animationDelay = `${index * 0.1}s`; // Stagger animation

        const sprite = document.createElement('div');
        sprite.className = 'icon-sprite';
        sprite.textContent = app.icon;

        const label = document.createElement('div');
        label.className = 'icon-label';
        label.textContent = app.name;

        icon.appendChild(sprite);
        icon.appendChild(label);

        icon.addEventListener('click', () => {
            this.openApp(app);
        });

        return icon;
    }

    openApp(app) {
        // Check if window is already open
        const existingWindow = this.windows.find(w => w.appId === app.id);
        if (existingWindow) {
            this.focusWindow(existingWindow.element);
            return;
        }

        // Create new window
        const windowElement = this.createWindow(app);
        this.windowsContainer.appendChild(windowElement);

        const windowData = {
            appId: app.id,
            element: windowElement
        };
        this.windows.push(windowData);

        // Load app content
        this.loadAppContent(app, windowElement.querySelector('.window-content'));
    }

    createWindow(app) {
        const window = document.createElement('div');
        window.className = 'window';
        window.style.left = Utils.snapToGrid(80 + this.windows.length * 20) + 'px';
        window.style.top = Utils.snapToGrid(60 + this.windows.length * 20) + 'px';
        window.style.zIndex = this.zIndexCounter++;

        const header = document.createElement('div');
        header.className = 'window-header';

        const title = document.createElement('div');
        title.className = 'window-title';
        title.innerHTML = `<span>${app.icon}</span><span>${app.name}</span>`;

        const closeBtn = document.createElement('div');
        closeBtn.className = 'window-close';
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', () => {
            this.closeWindow(window, app.id);
        });

        header.appendChild(title);
        header.appendChild(closeBtn);

        const content = document.createElement('div');
        content.className = 'window-content';

        window.appendChild(header);
        window.appendChild(content);

        // Make window draggable
        this.makeDraggable(window, header);

        // Focus on click
        window.addEventListener('mousedown', () => {
            this.focusWindow(window);
        });

        return window;
    }

    loadAppContent(app, contentElement) {
        switch (app.id) {
            case 'spellbook':
                if (!app.component) app.component = new Spellbook();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'archive':
                if (!app.component) app.component = new Archive();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'settings':
                if (!app.component) app.component = new Settings();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'quests':
                if (!app.component) app.component = new QuestJournal();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'spellcasting':
                if (!app.component) app.component = new SpellCasting();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'alchemy':
                if (!app.component) app.component = new AlchemyLab();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'constellation':
                if (!app.component) app.component = new ConstellationMap();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'calculator':
                if (!app.component) app.component = new MysticalCalculator();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'terminal':
                if (!app.component) app.component = new MysticalTerminal();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                if (window.achievements) window.achievements.unlock('commander');
                break;

            case 'calendar':
                if (!app.component) app.component = new LunarCalendar();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'achievements':
                if (!app.component) app.component = window.achievements;
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'themes':
                if (!app.component) app.component = window.themeManager;
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            case 'soundplayer':
                if (!app.component) app.component = new SoundPlayer();
                contentElement.innerHTML = app.component.render();
                app.component.attachEvents(contentElement);
                break;

            default:
                contentElement.innerHTML = `
                    <div style="text-align: center; padding: 32px;">
                        <div style="font-size: 48px; margin-bottom: 16px;">${app.icon}</div>
                        <p>${app.name}</p>
                        <p style="margin-top: 16px; opacity: 0.7;">This enchanted tool is still being crafted...</p>
                    </div>
                `;
                break;
        }

        // Check if all apps have been opened for explorer achievement
        if (window.achievements) {
            const openedApps = new Set(this.windows.map(w => w.appId));
            if (openedApps.size >= 8) {
                window.achievements.unlock('explorer');
            }
        }
    }

    closeWindow(windowElement, appId) {
        windowElement.remove();
        this.windows = this.windows.filter(w => w.appId !== appId);
    }

    focusWindow(windowElement) {
        windowElement.style.zIndex = this.zIndexCounter++;
    }

    makeDraggable(windowElement, handle) {
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;

        handle.addEventListener('mousedown', (e) => {
            isDragging = true;
            initialX = e.clientX - windowElement.offsetLeft;
            initialY = e.clientY - windowElement.offsetTop;
            this.focusWindow(windowElement);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;

                // Snap to grid
                currentX = Utils.snapToGrid(currentX);
                currentY = Utils.snapToGrid(currentY);

                // Keep within bounds
                currentX = Utils.clamp(currentX, 0, 640 - windowElement.offsetWidth);
                currentY = Utils.clamp(currentY, 0, 480 - windowElement.offsetHeight);

                windowElement.style.left = currentX + 'px';
                windowElement.style.top = currentY + 'px';
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }
}
