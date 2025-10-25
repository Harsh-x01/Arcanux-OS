// ARCANUX OS - Enhanced Familiar Assistant with AI Chatbot

class Familiar {
    constructor() {
        this.sprite = document.getElementById('familiar-sprite');
        this.dialogue = document.getElementById('familiar-dialogue');
        this.dialogueContent = this.dialogue.querySelector('.dialogue-content');
        this.isOpen = false;
        this.conversationHistory = [];
        this.userName = Utils.storage.get('user_name', 'Arcanist');
        this.isNightMode = Utils.storage.get('night_mode', true);
        this.context = {
            lastTopic: null,
            questionsAsked: 0,
            timesMet: Utils.storage.get('familiar_meetings', 0) + 1
        };

        Utils.storage.set('familiar_meetings', this.context.timesMet);
        this.updateSpriteState();

        this.tips = [
            "Click on desktop icons to open mystical applications!",
            "The Archive holds all your enchanted documents and scrolls.",
            "Adjust your arcane settings to customize your experience.",
            "Try changing themes to match your elemental affinity!",
            "Cast spells in the Spell Casting app to unlock new magic!",
            "Brew potions in the Alchemy Lab to discover recipes!",
            "Complete quests to gain XP and level up!",
            "Try the terminal and type 'help' for mystical commands!",
            "Discover constellations in the Star Map!",
            "Check your achievements to track your progress!"
        ];

        // AI Knowledge Base
        this.knowledge = {
            greetings: ['hello', 'hi', 'hey', 'greetings', 'hola', 'howdy'],
            farewell: ['bye', 'goodbye', 'see you', 'farewell', 'later'],
            help: ['help', 'assist', 'support', 'guide', 'how'],
            apps: {
                spellbook: ['spellbook', 'book', 'spell', 'magic book', 'tome'],
                quests: ['quest', 'task', 'mission', 'todo', 'objectives'],
                alchemy: ['alchemy', 'potion', 'brew', 'ingredients'],
                spellcasting: ['spell cast', 'cast', 'magic', 'rune'],
                themes: ['theme', 'color', 'element', 'fire', 'water', 'earth', 'air'],
                achievements: ['achievement', 'badge', 'unlock', 'reward'],
                terminal: ['terminal', 'command', 'console', 'cmd'],
                calculator: ['calculator', 'calc', 'math', 'calculate'],
                calendar: ['calendar', 'date', 'moon', 'lunar'],
                constellation: ['star', 'constellation', 'astronomy', 'sky'],
                archive: ['archive', 'file', 'document', 'library'],
                settings: ['setting', 'config', 'preference', 'option']
            },
            questions: {
                who: ['who are you', 'what are you', 'your name'],
                what: ['what is this', 'what can you do', 'features'],
                how: ['how do', 'how to', 'how can'],
                where: ['where is', 'where can', 'find'],
                why: ['why', 'reason', 'purpose']
            }
        };

        this.initializeUI();
    }

    initializeUI() {
        // Enhance dialogue box with chat interface
        this.dialogue.innerHTML = `
            <div id="familiar-chat-history" style="
                max-height: 200px;
                overflow-y: auto;
                margin-bottom: 8px;
                padding: 8px;
                background: rgba(230, 214, 184, 0.5);
                border-radius: 4px;
            "></div>
            <div style="display: flex; gap: 4px;">
                <input type="text"
                       id="familiar-input"
                       placeholder="Ask me anything..."
                       style="
                           flex: 1;
                           padding: 6px;
                           background: #f4e8d0;
                           border: 2px solid #8b7355;
                           color: #1a0f2e;
                           font-family: 'Press Start 2P', monospace;
                           font-size: 8px;
                       ">
                <button id="familiar-send" style="
                    padding: 6px 12px;
                    background: #6b4c9a;
                    border: 2px solid #ffd700;
                    color: #f0e6ff;
                    font-family: 'Press Start 2P', monospace;
                    font-size: 8px;
                    cursor: pointer;
                ">Send</button>
            </div>
        `;

        this.chatHistory = this.dialogue.querySelector('#familiar-chat-history');
        this.input = this.dialogue.querySelector('#familiar-input');
        this.sendBtn = this.dialogue.querySelector('#familiar-send');

        // Event listeners
        this.sprite.addEventListener('click', () => {
            this.toggle();
        });

        if (this.sendBtn) {
            this.sendBtn.addEventListener('click', () => this.sendMessage());
        }

        if (this.input) {
            this.input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Close on click outside
        document.addEventListener('click', (e) => {
            if (this.isOpen &&
                !this.sprite.contains(e.target) &&
                !this.dialogue.contains(e.target)) {
                // Don't close when clicking input
                if (e.target !== this.input && e.target !== this.sendBtn) {
                    // this.close(); // Commented to keep chat open
                }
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

        // Focus input
        if (this.input) {
            setTimeout(() => this.input.focus(), 100);
        }
    }

    close() {
        this.isOpen = false;
        this.dialogue.classList.add('hidden');
    }

    getGreeting() {
        // If it's day mode, owl is sleeping
        if (!this.isNightMode) {
            return "💤 *Zzz...* The owl is sleeping peacefully. Nocturnal creatures rest during the day. Return when night falls!";
        }

        const greetings = [
            `Hoot hoot! Welcome, ${this.userName}! I am your mystical familiar. How may I assist you today?`,
            `Greetings, ${this.userName}! I've been watching over the realm. What wisdom do you seek?`,
            `Ah, ${this.userName}! The stars told me you would summon me. What can I help you with?`,
            `Welcome back, ${this.userName}! This is meeting number ${this.context.timesMet}. What brings you here?`
        ];
        return Utils.randomElement(greetings);
    }

    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage('user', message);
        this.input.value = '';

        // Process and respond
        setTimeout(() => {
            const response = this.processMessage(message);
            this.addMessage('owl', response);
        }, 500);
    }

    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            margin-bottom: 8px;
            padding: 6px;
            background: ${sender === 'user' ? 'rgba(107, 76, 154, 0.3)' : 'rgba(255, 215, 0, 0.2)'};
            border-left: 3px solid ${sender === 'user' ? '#6b4c9a' : '#ffd700'};
            font-size: 8px;
            line-height: 12px;
            color: #1a0f2e;
        `;

        const prefix = sender === 'user' ? `${this.userName}: ` : '🦉 Familiar: ';
        messageDiv.textContent = prefix + text;

        this.chatHistory.appendChild(messageDiv);
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;

        this.conversationHistory.push({ sender, text, timestamp: Date.now() });
    }

    processMessage(message) {
        const lowerMsg = message.toLowerCase();
        this.context.questionsAsked++;

        // Check if owl is sleeping (day mode)
        if (!this.isNightMode) {
            const sleepResponses = [
                "💤 *Zzz...* The owl is sleeping during daylight hours...",
                "💤 *Snooze...* I rest when the sun is up. Try again at night!",
                "💤 *Zzz...* Nocturnal creatures need their day sleep... Come back at night!",
                "💤 The familiar only awakens at night. Wait for the moon to rise..."
            ];
            return Utils.randomElement(sleepResponses);
        }

        // Check for greetings
        if (this.matchKeywords(lowerMsg, this.knowledge.greetings)) {
            return this.respondToGreeting();
        }

        // Check for farewell
        if (this.matchKeywords(lowerMsg, this.knowledge.farewell)) {
            return this.respondToFarewell();
        }

        // Check for help requests
        if (this.matchKeywords(lowerMsg, this.knowledge.help)) {
            return this.respondToHelp(lowerMsg);
        }

        // Check for app-specific questions
        for (const [appId, keywords] of Object.entries(this.knowledge.apps)) {
            if (this.matchKeywords(lowerMsg, keywords)) {
                return this.respondToApp(appId);
            }
        }

        // Check for question types
        if (lowerMsg.includes('who are you') || lowerMsg.includes('what are you')) {
            return this.respondToWhoAmI();
        }

        if (lowerMsg.includes('level') || lowerMsg.includes('xp')) {
            return this.respondToLevel();
        }

        if (lowerMsg.includes('achievement')) {
            return this.respondToAchievements();
        }

        if (lowerMsg.includes('tip') || lowerMsg.includes('advice')) {
            return Utils.randomElement(this.tips);
        }

        if (lowerMsg.includes('joke') || lowerMsg.includes('funny')) {
            return this.respondWithJoke();
        }

        if (lowerMsg.includes('weather')) {
            return "The mystical realm has eternal twilight with occasional meteor showers! Perfect for spell casting.";
        }

        if (lowerMsg.includes('time')) {
            const now = new Date();
            return `The mortal realm shows ${now.toLocaleTimeString()}. Check the clock widget in the corner!`;
        }

        // Default responses
        return this.respondToGeneral(lowerMsg);
    }

    matchKeywords(message, keywords) {
        return keywords.some(keyword => message.includes(keyword));
    }

    respondToGreeting() {
        const responses = [
            `Hoot hoot! Good to see you, ${this.userName}!`,
            "Greetings! The stars shine brightly upon you!",
            "Hello! Ready to explore more magic?",
            "Hoot! What mystical adventure awaits us today?"
        ];
        return Utils.randomElement(responses);
    }

    respondToFarewell() {
        const responses = [
            `May the stars guide your path, ${this.userName}!`,
            "Until we meet again! Keep practicing your magic!",
            "Farewell! The realm will await your return.",
            "Hoot hoot! Safe travels through the mystical realms!"
        ];
        return Utils.randomElement(responses);
    }

    respondToHelp(message) {
        if (message.includes('how')) {
            return "I can help you with anything in ARCANUX OS! Ask me about apps, quests, spells, alchemy, or just chat! Try asking 'Tell me about quests' or 'How do I cast spells?'";
        }
        return "I'm here to guide you! I can explain apps, give tips, answer questions about the system, and even chat! What would you like to know?";
    }

    respondToApp(appId) {
        const responses = {
            spellbook: "The Spellbook contains ancient magical knowledge! Click the 📖 icon and browse through 5 pages of spells and lore.",
            quests: "The Quest Journal tracks your missions! Complete quests to earn XP and level up. Each quest rewards you with experience points!",
            alchemy: "The Alchemy Lab lets you brew potions! Combine 2 ingredients in the cauldron. Try Moonstone + Stardust for a Healing Potion!",
            spellcasting: "In Spell Casting, draw rune patterns to cast magic! Start with simple circles for Light spells. Cast more to unlock Fire and Ice!",
            themes: "The Theme Switcher has 5 elemental themes: Arcane, Fire, Water, Earth, and Air! Each changes the entire OS color scheme.",
            achievements: "The Achievement system tracks 10 unlockable badges! Complete quests, cast spells, brew potions, and explore to earn them all!",
            terminal: "The Terminal is a mystical command console! Type 'help' to see available commands like 'cast', 'summon', and 'fortune'!",
            calculator: "The Calculator is a magical abacus! Use it for mystical mathematics. It supports +, -, ×, and ÷ operations!",
            calendar: "The Lunar Calendar shows moon phases and mystical events! Navigate months to see the celestial cycles.",
            constellation: "The Star Map has 3 constellations to discover! Click on stars to reveal The Wizard, The Dragon, and The Chalice!",
            archive: "The Grand Archive stores your mystical documents! Add new tomes and organize your magical library.",
            settings: "Settings lets you customize ARCANUX OS! Control animations, sounds, brightness, and export your data."
        };
        return responses[appId] || "That's a magical tool indeed! Click its icon to explore its features!";
    }

    respondToWhoAmI() {
        return `I am your mystical familiar - a wise owl bound to ARCANUX OS! I've been enchanted with knowledge of all the realm's secrets. I can answer questions, give tips, and help you on your journey to become a Master Arcanist!`;
    }

    respondToLevel() {
        const xp = Utils.storage.get('player_xp', 0);
        const level = Math.floor(xp / 100) + 1;
        const xpNeeded = 100 - (xp % 100);
        return `You are currently Level ${level} with ${xp} total XP! You need ${xpNeeded} more XP to reach Level ${level + 1}. Complete quests to earn more!`;
    }

    respondToAchievements() {
        if (window.achievements) {
            const progress = window.achievements.getProgress();
            return `You've unlocked ${progress.unlocked} out of ${progress.total} achievements (${progress.percentage}%)! Open the Achievements app to see which ones you can still earn!`;
        }
        return "Check the Achievements app to track your progress and see what you've unlocked!";
    }

    respondWithJoke() {
        const jokes = [
            "Why did the wizard break up with his wand? It wasn't his type! Hoot hoot!",
            "What do you call a wizard who lives in a desert? A sand-witch! 🦉",
            "Why don't owls study for tests? Because we wing it! Hoot!",
            "How do you organize a space party? You planet! ...wait, wrong realm. Hoot!",
            "What's a wizard's favorite programming language? Spell-script! Hoot hoot!"
        ];
        return Utils.randomElement(jokes);
    }

    respondToGeneral(message) {
        // Context-aware responses
        const responses = [
            "Interesting question! I sense great curiosity in you. Try asking me about specific apps or features!",
            "Hmmm, the ancient texts don't have a clear answer for that. Ask me about quests, spells, or potions!",
            "The mystical energies are unclear... Try asking 'What can you help me with?' for guidance!",
            "Hoot! I may not understand that yet, but I'm learning! Ask me about ARCANUX OS features!",
            "That's beyond my current wisdom, but ask me about apps, achievements, or your level!",
            `Interesting, ${this.userName}! I can help with questions about apps, spells, quests, and more. What would you like to know?`
        ];
        return Utils.randomElement(responses);
    }

    // Keep for backward compatibility
    speak(message) {
        this.open();
        this.addMessage('owl', message);
    }

    randomTip() {
        const tip = Utils.randomElement(this.tips);
        this.open();
        this.addMessage('owl', tip);
    }

    // Day/Night state management
    updateDayNightState(isNight) {
        this.isNightMode = isNight;
        this.updateSpriteState();
    }

    updateSpriteState() {
        if (this.sprite) {
            if (this.isNightMode) {
                // Night mode: awake owl
                this.sprite.innerHTML = '🦉';
                this.sprite.style.filter = 'drop-shadow(0 2px 8px rgba(157, 127, 232, 0.8))';
                this.sprite.style.opacity = '1';
            } else {
                // Day mode: sleeping owl with ZZZ
                this.sprite.innerHTML = '🦉<span style="font-size: 20px; position: absolute; top: -10px; right: -10px;">💤</span>';
                this.sprite.style.filter = 'drop-shadow(0 2px 8px rgba(255, 215, 0, 0.3))';
                this.sprite.style.opacity = '0.6';
                this.sprite.style.position = 'relative';
            }
        }
    }
}
