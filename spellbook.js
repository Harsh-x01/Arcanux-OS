// ARCANUX OS - Spellbook Application

class Spellbook {
    constructor() {
        this.currentPage = 0;
        this.pages = [
            {
                title: 'Tome of Welcome',
                content: `
                    <h2 style="font-size: 14px; margin-bottom: 16px; color: #6b4c9a;">✦ Welcome, Arcanist ✦</h2>
                    <p style="margin-bottom: 12px;">
                        You have entered the realm of ARCANUX, a mystical operating system where magic and technology converge.
                    </p>
                    <p style="margin-bottom: 12px;">
                        This Spellbook contains your most powerful incantations and knowledge scrolls.
                    </p>
                    <p>
                        Navigate through the pages to discover ancient wisdom and modern sorcery.
                    </p>
                `
            },
            {
                title: 'Spell: Light',
                content: `
                    <h2 style="font-size: 14px; margin-bottom: 16px; color: #6b4c9a;">✧ Illumination Spell ✧</h2>
                    <p style="margin-bottom: 12px;"><strong>Type:</strong> Evocation</p>
                    <p style="margin-bottom: 12px;"><strong>Incantation:</strong> "Lux Aeterna"</p>
                    <p style="margin-bottom: 12px;">
                        <strong>Effect:</strong> Creates a sphere of pure light that banishes darkness and reveals hidden truths.
                    </p>
                    <p style="margin-bottom: 12px;">
                        <strong>Components:</strong> A firefly captured at midnight, powdered moonstone
                    </p>
                    <p>
                        <strong>Duration:</strong> Until dispelled or 1 hour, whichever comes first
                    </p>
                `
            },
            {
                title: 'Spell: Data Recovery',
                content: `
                    <h2 style="font-size: 14px; margin-bottom: 16px; color: #6b4c9a;">✦ Restoration Ritual ✦</h2>
                    <p style="margin-bottom: 12px;"><strong>Type:</strong> Divination/Restoration</p>
                    <p style="margin-bottom: 12px;"><strong>Incantation:</strong> "Recupero Datorum"</p>
                    <p style="margin-bottom: 12px;">
                        <strong>Effect:</strong> Recovers lost or corrupted data from the ethereal backup plane.
                    </p>
                    <p style="margin-bottom: 12px;">
                        <strong>Components:</strong> Crystal focus, backup sigil
                    </p>
                    <p>
                        <strong>Success Rate:</strong> 85% for recent data, 40% for ancient archives
                    </p>
                `
            },
            {
                title: 'Rune Reference',
                content: `
                    <h2 style="font-size: 14px; margin-bottom: 16px; color: #6b4c9a;">✧ Arcane Runes ✧</h2>
                    <p style="margin-bottom: 12px;"><strong>✦</strong> - Power Rune: Amplifies magical effects</p>
                    <p style="margin-bottom: 12px;"><strong>✧</strong> - Focus Rune: Improves concentration</p>
                    <p style="margin-bottom: 12px;"><strong>⚡</strong> - Energy Rune: Channels raw power</p>
                    <p style="margin-bottom: 12px;"><strong>🔮</strong> - Divination Rune: Reveals secrets</p>
                    <p style="margin-bottom: 12px;"><strong>📜</strong> - Knowledge Rune: Preserves information</p>
                    <p>
                        <strong>⚗️</strong> - Alchemy Rune: Transforms matter
                    </p>
                `
            },
            {
                title: 'System Commands',
                content: `
                    <h2 style="font-size: 14px; margin-bottom: 16px; color: #6b4c9a;">✦ Mystical Commands ✦</h2>
                    <p style="margin-bottom: 12px;">
                        <strong>Summon Archive:</strong> Opens the Grand Archive of files
                    </p>
                    <p style="margin-bottom: 12px;">
                        <strong>Configure Runes:</strong> Access the Settings sanctum
                    </p>
                    <p style="margin-bottom: 12px;">
                        <strong>Consult Familiar:</strong> Click the owl for guidance
                    </p>
                    <p>
                        <strong>Banish Window:</strong> Click the × rune to close
                    </p>
                `
            }
        ];
    }

    render() {
        const page = this.pages[this.currentPage];
        return `
            <div class="spellbook-page">
                ${page.content}
                <div class="spellbook-navigation">
                    <button class="spell-nav-btn" id="prev-page" ${this.currentPage === 0 ? 'disabled' : ''}>
                        ← Previous
                    </button>
                    <span style="font-size: 8px;">Page ${this.currentPage + 1} of ${this.pages.length}</span>
                    <button class="spell-nav-btn" id="next-page" ${this.currentPage === this.pages.length - 1 ? 'disabled' : ''}>
                        Next →
                    </button>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        const prevBtn = container.querySelector('#prev-page');
        const nextBtn = container.querySelector('#next-page');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (this.currentPage > 0) {
                    this.currentPage--;
                    container.innerHTML = this.render();
                    this.attachEvents(container);
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.currentPage < this.pages.length - 1) {
                    this.currentPage++;
                    container.innerHTML = this.render();
                    this.attachEvents(container);
                }
            });
        }
    }
}
