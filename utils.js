// ARCANUX OS - Utility Functions

const Utils = {
    // Snap to 16px grid
    snapToGrid: (value) => {
        return Math.round(value / 16) * 16;
    },

    // Generate unique ID
    generateId: () => {
        return `id-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    // LocalStorage helpers
    storage: {
        set: (key, value) => {
            try {
                localStorage.setItem(`arcanux_${key}`, JSON.stringify(value));
            } catch (e) {
                console.error('Storage error:', e);
            }
        },
        get: (key, defaultValue = null) => {
            try {
                const item = localStorage.getItem(`arcanux_${key}`);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.error('Storage error:', e);
                return defaultValue;
            }
        },
        remove: (key) => {
            localStorage.removeItem(`arcanux_${key}`);
        }
    },

    // Clamp value between min and max
    clamp: (value, min, max) => {
        return Math.min(Math.max(value, min), max);
    },

    // Random integer between min and max (inclusive)
    randomInt: (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Random element from array
    randomElement: (array) => {
        return array[Math.floor(Math.random() * array.length)];
    }
};
