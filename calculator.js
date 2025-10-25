// ARCANUX OS - Mystical Calculator

class MysticalCalculator {
    constructor() {
        this.display = '0';
        this.currentValue = 0;
        this.previousValue = 0;
        this.operation = null;
        this.newNumber = true;
    }

    render() {
        return `
            <div>
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px; text-align: center;">
                    🔢 Mystical Abacus
                </h3>

                <div style="
                    background: #0a0515;
                    border: 3px solid #6b4c9a;
                    padding: 16px;
                    margin-bottom: 16px;
                    text-align: right;
                    font-size: 16px;
                    color: #ffd700;
                    min-height: 32px;
                    overflow-x: auto;
                ">${this.display}</div>

                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                    ${this.createButton('7')}
                    ${this.createButton('8')}
                    ${this.createButton('9')}
                    ${this.createButton('÷', 'operator')}

                    ${this.createButton('4')}
                    ${this.createButton('5')}
                    ${this.createButton('6')}
                    ${this.createButton('×', 'operator')}

                    ${this.createButton('1')}
                    ${this.createButton('2')}
                    ${this.createButton('3')}
                    ${this.createButton('-', 'operator')}

                    ${this.createButton('C', 'clear')}
                    ${this.createButton('0')}
                    ${this.createButton('=', 'equals')}
                    ${this.createButton('+', 'operator')}
                </div>

                <div style="margin-top: 16px; padding: 12px; background: rgba(109, 76, 154, 0.2); font-size: 8px; text-align: center;">
                    ✨ Enchanted Calculations ✨
                </div>
            </div>
        `;
    }

    createButton(label, type = 'number') {
        const colors = {
            number: 'background: rgba(107, 76, 154, 0.5); border: 2px solid #6b4c9a;',
            operator: 'background: rgba(255, 215, 0, 0.2); border: 2px solid #ffd700;',
            equals: 'background: rgba(0, 212, 170, 0.3); border: 2px solid #00d4aa;',
            clear: 'background: rgba(157, 127, 232, 0.3); border: 2px solid #9d7fe8;'
        };

        return `
            <button class="calc-btn"
                    data-value="${label}"
                    data-type="${type}"
                    style="
                        ${colors[type]}
                        color: #f0e6ff;
                        padding: 16px;
                        font-family: 'Press Start 2P', monospace;
                        font-size: 12px;
                        cursor: pointer;
                        transition: all 0.1s;
                    ">${label}</button>
        `;
    }

    attachEvents(container) {
        const buttons = container.querySelectorAll('.calc-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const value = btn.dataset.value;
                const type = btn.dataset.type;

                this.handleInput(value, type, container);
            });

            // Hover effects
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'scale(1.05)';
                btn.style.boxShadow = '0 0 8px var(--color-glow)';
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'scale(1)';
                btn.style.boxShadow = 'none';
            });
        });

        // Keyboard support
        document.addEventListener('keydown', this.handleKeyboard.bind(this, container));
    }

    handleInput(value, type, container) {
        if (type === 'number') {
            if (this.newNumber) {
                this.display = value;
                this.newNumber = false;
            } else {
                this.display = this.display === '0' ? value : this.display + value;
            }
        } else if (type === 'operator') {
            this.previousValue = parseFloat(this.display);
            this.operation = value;
            this.newNumber = true;
        } else if (type === 'equals') {
            this.calculate();
            this.newNumber = true;
        } else if (type === 'clear') {
            this.clear();
        }

        this.updateDisplay(container);
    }

    calculate() {
        const current = parseFloat(this.display);
        let result = 0;

        switch (this.operation) {
            case '+':
                result = this.previousValue + current;
                break;
            case '-':
                result = this.previousValue - current;
                break;
            case '×':
                result = this.previousValue * current;
                break;
            case '÷':
                result = current !== 0 ? this.previousValue / current : 'Error';
                break;
            default:
                return;
        }

        this.display = result.toString();
        this.operation = null;
    }

    clear() {
        this.display = '0';
        this.currentValue = 0;
        this.previousValue = 0;
        this.operation = null;
        this.newNumber = true;
    }

    handleKeyboard(container, e) {
        const key = e.key;

        if (/[0-9]/.test(key)) {
            this.handleInput(key, 'number', container);
        } else if (key === '+') {
            this.handleInput('+', 'operator', container);
        } else if (key === '-') {
            this.handleInput('-', 'operator', container);
        } else if (key === '*') {
            this.handleInput('×', 'operator', container);
        } else if (key === '/') {
            e.preventDefault();
            this.handleInput('÷', 'operator', container);
        } else if (key === 'Enter' || key === '=') {
            this.handleInput('=', 'equals', container);
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            this.handleInput('C', 'clear', container);
        }
    }

    updateDisplay(container) {
        const displayEl = container.querySelector('div[style*="min-height: 32px"]');
        if (displayEl) {
            displayEl.textContent = this.display;
        }
    }
}
