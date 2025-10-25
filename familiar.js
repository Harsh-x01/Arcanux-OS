// ARCANUX OS - Familiar Assistant

class Familiar {
    constructor() {
        this.sprite = document.getElementById('familiar-sprite');
        this.dialogue = document.getElementById('familiar-dialogue');
        this.dialogueContent = this.dialogue.querySelector('.dialogue-content');
        this.isOpen = false;

        this.tips = [
            "Click on desktop icons to open mystical applications!",
            "The Archive holds all your enchanted documents and scrolls.",
            "Adjust your arcane settings to customize your experience.",
            "Notifications appear as floating scrolls in the upper right.",
            "I'm always here if you need guidance on your magical journey!",
            "Try dragging windows around to organize your workspace.",
            "The Spellbook contains powerful incantations and knowledge.",
            "Your data is safely stored in the ethereal localStorage realm.",
            "Each window can be closed with the × rune in the corner.",
            "The summoning circle appears each time you boot the system."
        ];

        this.initializeEvents();
    }

    initializeEvents() {
        this.sprite.addEventListener('click', () => {
            this.toggle();
        });

        // Close on click outside
        document.addEventListener('click', (e) => {
            if (this.isOpen &&
                !this.sprite.contains(e.target) &&
                !this.dialogue.contains(e.target)) {
                this.close();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        this.dialogue.classList.remove('hidden');

        if (!this.dialogueContent.textContent) {
            this.speak(Utils.randomElement(this.tips));
        }
    }

    close() {
        this.isOpen = false;
        this.dialogue.classList.add('hidden');
    }

    speak(message) {
        this.dialogueContent.textContent = message;
        this.open();

        // Auto-close after reading time
        const readingTime = Math.max(3000, message.length * 50);
        setTimeout(() => {
            this.close();
        }, readingTime);
    }

    randomTip() {
        this.speak(Utils.randomElement(this.tips));
    }
}
