// ARCANUX OS - Lunar Calendar

class LunarCalendar {
    constructor() {
        this.currentDate = new Date();
        this.events = Utils.storage.get('calendar_events', [
            { date: '2025-10-31', title: 'All Hallows Eve', icon: '🎃' },
            { date: '2025-12-21', title: 'Winter Solstice', icon: '❄️' }
        ]);
    }

    getMoonPhase(date) {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        // Simplified moon phase calculation
        const c = year - 1900;
        const e = (11 * (year % 19) + c + 17) % 30;
        const phase = ((day + e) % 30);

        if (phase < 2) return { emoji: '🌑', name: 'New Moon' };
        if (phase < 7) return { emoji: '🌒', name: 'Waxing Crescent' };
        if (phase < 9) return { emoji: '🌓', name: 'First Quarter' };
        if (phase < 14) return { emoji: '🌔', name: 'Waxing Gibbous' };
        if (phase < 16) return { emoji: '🌕', name: 'Full Moon' };
        if (phase < 21) return { emoji: '🌖', name: 'Waning Gibbous' };
        if (phase < 23) return { emoji: '🌗', name: 'Last Quarter' };
        return { emoji: '🌘', name: 'Waning Crescent' };
    }

    getDaysInMonth(date) {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    }

    getFirstDayOfMonth(date) {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    }

    render() {
        const moonPhase = this.getMoonPhase(this.currentDate);
        const daysInMonth = this.getDaysInMonth(this.currentDate);
        const firstDay = this.getFirstDayOfMonth(this.currentDate);
        const today = new Date();

        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        return `
            <div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <button class="spell-nav-btn" id="prev-month" style="padding: 4px 8px; font-size: 8px;">←</button>
                    <h3 style="font-size: 12px; color: #ffd700;">
                        ${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}
                    </h3>
                    <button class="spell-nav-btn" id="next-month" style="padding: 4px 8px; font-size: 8px;">→</button>
                </div>

                <div style="text-align: center; margin-bottom: 16px; padding: 12px; background: rgba(107, 76, 154, 0.3);">
                    <div style="font-size: 32px; margin-bottom: 4px;">${moonPhase.emoji}</div>
                    <div style="font-size: 10px; color: #00d4aa;">${moonPhase.name}</div>
                </div>

                <!-- Calendar Grid -->
                <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 16px;">
                    ${dayNames.map(day => `
                        <div style="text-align: center; font-size: 8px; color: #9d7fe8; padding: 4px;">
                            ${day}
                        </div>
                    `).join('')}

                    ${[...Array(firstDay)].map(() => `
                        <div style="padding: 8px;"></div>
                    `).join('')}

                    ${[...Array(daysInMonth)].map((_, i) => {
                        const day = i + 1;
                        const dateStr = `${this.currentDate.getFullYear()}-${String(this.currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const isToday = day === today.getDate() &&
                                       this.currentDate.getMonth() === today.getMonth() &&
                                       this.currentDate.getFullYear() === today.getFullYear();
                        const hasEvent = this.events.some(e => e.date === dateStr);

                        return `
                            <div style="
                                text-align: center;
                                font-size: 8px;
                                padding: 8px 4px;
                                background: ${isToday ? 'rgba(255, 215, 0, 0.3)' : 'rgba(45, 27, 78, 0.3)'};
                                border: 2px solid ${isToday ? '#ffd700' : (hasEvent ? '#00d4aa' : '#6b4c9a')};
                                position: relative;
                            ">
                                ${day}
                                ${hasEvent ? '<div style="position: absolute; top: 2px; right: 2px; font-size: 6px;">✨</div>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Events -->
                <div>
                    <h4 style="font-size: 10px; color: #00d4aa; margin-bottom: 8px;">Mystical Events</h4>
                    <div style="font-size: 8px;">
                        ${this.events.length > 0 ? this.events.map(event => `
                            <div style="
                                padding: 8px;
                                margin-bottom: 4px;
                                background: rgba(109, 76, 154, 0.2);
                                border-left: 3px solid #00d4aa;
                            ">
                                ${event.icon} ${event.title} - ${event.date}
                            </div>
                        `).join('') : `
                            <div style="opacity: 0.6; text-align: center; padding: 16px;">
                                No events scheduled
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        const prevBtn = container.querySelector('#prev-month');
        const nextBtn = container.querySelector('#next-month');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                container.innerHTML = this.render();
                this.attachEvents(container);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                container.innerHTML = this.render();
                this.attachEvents(container);
            });
        }
    }
}
