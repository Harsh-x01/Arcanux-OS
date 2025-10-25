// ARCANUX OS - Grand Archive (File Browser)

class Archive {
    constructor() {
        this.files = this.loadFiles();
    }

    loadFiles() {
        // Load from storage or use defaults
        const saved = Utils.storage.get('archive_files');
        if (saved) return saved;

        return [
            { id: 1, name: 'Ancient Prophecy', type: 'scroll', icon: '📜', content: 'The stars align when magic meets technology...' },
            { id: 2, name: 'Potion Recipes', type: 'book', icon: '📖', content: 'Mix moonlight with stardust for invisibility...' },
            { id: 3, name: 'Familiar Care Guide', type: 'book', icon: '📘', content: 'Feed your owl wisdom seeds daily...' },
            { id: 4, name: 'Crystal Formations', type: 'scroll', icon: '💎', content: 'Crystals grow in patterns of sacred geometry...' },
            { id: 5, name: 'Wand Crafting Manual', type: 'book', icon: '🪄', content: 'Select wood aligned with your element...' },
            { id: 6, name: 'Spell Components List', type: 'scroll', icon: '📋', content: 'Dragon scales, phoenix feathers, unicorn hair...' }
        ];
    }

    saveFiles() {
        Utils.storage.set('archive_files', this.files);
    }

    render() {
        return `
            <div style="margin-bottom: 16px;">
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 12px;">
                    📚 Grand Archive
                </h3>
                <p style="font-size: 8px; margin-bottom: 16px; opacity: 0.8;">
                    Your mystical library of knowledge and artifacts
                </p>
            </div>
            <div class="archive-grid">
                ${this.files.map(file => `
                    <div class="archive-item" data-file-id="${file.id}">
                        <div class="archive-icon">${file.icon}</div>
                        <div style="font-size: 8px;">${file.name}</div>
                    </div>
                `).join('')}
            </div>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 2px solid rgba(109, 76, 154, 0.3);">
                <button id="add-file-btn" class="spell-nav-btn">+ Add New Tome</button>
            </div>
        `;
    }

    attachEvents(container) {
        // File click handlers
        const fileItems = container.querySelectorAll('.archive-item');
        fileItems.forEach(item => {
            item.addEventListener('click', () => {
                const fileId = parseInt(item.dataset.fileId);
                const file = this.files.find(f => f.id === fileId);
                if (file) {
                    this.openFile(file);
                }
            });
        });

        // Add file button
        const addBtn = container.querySelector('#add-file-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                this.addNewFile(container);
            });
        }
    }

    openFile(file) {
        window.notifications.add({
            message: `Opening ${file.name}...`,
            duration: 2000
        });

        window.familiar.speak(`Ah, ${file.name}! ${file.content}`);
    }

    addNewFile(container) {
        const icons = ['📜', '📖', '📘', '💎', '🪄', '📋', '🔮', '⚗️'];
        const newFile = {
            id: Date.now(),
            name: `New Tome ${this.files.length + 1}`,
            type: 'book',
            icon: Utils.randomElement(icons),
            content: 'A blank page awaits your wisdom...'
        };

        this.files.push(newFile);
        this.saveFiles();

        // Re-render
        container.innerHTML = this.render();
        this.attachEvents(container);

        window.notifications.add({
            message: 'New tome added to the Archive!',
            duration: 2000
        });
    }
}
