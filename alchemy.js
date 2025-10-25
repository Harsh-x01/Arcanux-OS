// ARCANUX OS - Alchemy Lab

class AlchemyLab {
    constructor() {
        this.inventory = Utils.storage.get('alchemy_inventory', [
            { id: 1, name: 'Moonstone', icon: '🌙', qty: 3 },
            { id: 2, name: 'Dragon Scale', icon: '🐉', qty: 2 },
            { id: 3, name: 'Phoenix Feather', icon: '🪶', qty: 1 },
            { id: 4, name: 'Stardust', icon: '✨', qty: 5 }
        ]);

        this.recipes = [
            { name: 'Healing Potion', ingredients: ['Moonstone', 'Stardust'], result: '💚', effect: 'Restores vitality' },
            { name: 'Strength Elixir', ingredients: ['Dragon Scale', 'Phoenix Feather'], result: '💪', effect: 'Increases power' },
            { name: 'Invisibility Brew', ingredients: ['Moonstone', 'Phoenix Feather'], result: '👻', effect: 'Grants invisibility' },
            { name: 'Mana Potion', ingredients: ['Stardust', 'Stardust'], result: '💙', effect: 'Restores magical energy' }
        ];

        this.selectedIngredients = [];
        this.potionsBrewed = Utils.storage.get('potions_brewed', 0);
    }

    render() {
        return `
            <div>
                <h3 style="font-size: 12px; color: #ffd700; margin-bottom: 16px;">
                    ⚗️ Alchemy Laboratory
                </h3>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <!-- Inventory -->
                    <div>
                        <h4 style="font-size: 10px; color: #00d4aa; margin-bottom: 8px;">Inventory</h4>
                        <div style="background: rgba(45, 27, 78, 0.5); padding: 8px; min-height: 120px;">
                            ${this.inventory.map(item => `
                                <div class="ingredient-item"
                                     data-ingredient="${item.name}"
                                     style="
                                        padding: 6px;
                                        margin-bottom: 4px;
                                        background: rgba(107, 76, 154, 0.3);
                                        border: 2px solid ${this.selectedIngredients.includes(item.name) ? '#ffd700' : '#6b4c9a'};
                                        cursor: pointer;
                                        font-size: 8px;
                                        display: flex;
                                        justify-content: space-between;
                                    ">
                                    <span>${item.icon} ${item.name}</span>
                                    <span>×${item.qty}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Cauldron -->
                    <div>
                        <h4 style="font-size: 10px; color: #00d4aa; margin-bottom: 8px;">Cauldron</h4>
                        <div style="
                            background: rgba(10, 5, 21, 0.8);
                            padding: 16px;
                            min-height: 120px;
                            border: 2px solid #6b4c9a;
                            text-align: center;
                        ">
                            <div style="font-size: 24px; margin-bottom: 8px;">🍲</div>
                            ${this.selectedIngredients.length > 0 ? `
                                <div style="font-size: 8px;">
                                    ${this.selectedIngredients.map(ing => {
                                        const item = this.inventory.find(i => i.name === ing);
                                        return item ? item.icon : '';
                                    }).join(' + ')}
                                </div>
                            ` : `
                                <div style="font-size: 8px; opacity: 0.6;">
                                    Add ingredients...
                                </div>
                            `}
                        </div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px;">
                    <button class="spell-nav-btn" id="brew-potion">🧪 Brew Potion</button>
                    <button class="spell-nav-btn" id="clear-cauldron">Clear</button>
                </div>

                <!-- Recipes -->
                <div>
                    <h4 style="font-size: 10px; color: #00d4aa; margin-bottom: 8px;">Known Recipes</h4>
                    <div style="font-size: 8px;">
                        ${this.recipes.map(recipe => `
                            <div style="
                                padding: 8px;
                                margin-bottom: 4px;
                                background: rgba(109, 76, 154, 0.2);
                                border-left: 3px solid #6b4c9a;
                            ">
                                <div style="margin-bottom: 4px;">
                                    <strong>${recipe.result} ${recipe.name}</strong>
                                </div>
                                <div style="opacity: 0.8;">
                                    ${recipe.ingredients.join(' + ')} → ${recipe.effect}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="margin-top: 16px; padding: 8px; background: rgba(109, 76, 154, 0.2); font-size: 8px; text-align: center;">
                    Potions Brewed: ${this.potionsBrewed}
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        // Ingredient selection
        const ingredientItems = container.querySelectorAll('.ingredient-item');
        ingredientItems.forEach(item => {
            item.addEventListener('click', () => {
                const ingredientName = item.dataset.ingredient;
                this.toggleIngredient(ingredientName, container);
            });
        });

        // Brew button
        const brewBtn = container.querySelector('#brew-potion');
        if (brewBtn) {
            brewBtn.addEventListener('click', () => this.brewPotion(container));
        }

        // Clear button
        const clearBtn = container.querySelector('#clear-cauldron');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.selectedIngredients = [];
                container.innerHTML = this.render();
                this.attachEvents(container);
            });
        }
    }

    toggleIngredient(ingredientName, container) {
        const item = this.inventory.find(i => i.name === ingredientName);
        if (!item || item.qty === 0) return;

        const index = this.selectedIngredients.indexOf(ingredientName);
        if (index > -1) {
            // Remove
            this.selectedIngredients.splice(index, 1);
        } else {
            // Add
            if (this.selectedIngredients.length < 2) {
                this.selectedIngredients.push(ingredientName);
            } else {
                window.notifications.add({
                    message: 'Cauldron can only hold 2 ingredients!',
                    duration: 2000
                });
                return;
            }
        }

        // Re-render
        container.innerHTML = this.render();
        this.attachEvents(container);
    }

    brewPotion(container) {
        if (this.selectedIngredients.length !== 2) {
            window.notifications.add({
                message: 'Add exactly 2 ingredients to brew!',
                duration: 2000
            });
            return;
        }

        // Check if recipe matches
        const sorted = [...this.selectedIngredients].sort();
        const recipe = this.recipes.find(r => {
            const recipeSorted = [...r.ingredients].sort();
            return JSON.stringify(sorted) === JSON.stringify(recipeSorted);
        });

        if (recipe) {
            // Success!
            window.notifications.add({
                message: `${recipe.result} ${recipe.name} created! ${recipe.effect}`,
                duration: 4000
            });

            // Remove ingredients from inventory
            this.selectedIngredients.forEach(ingName => {
                const item = this.inventory.find(i => i.name === ingName);
                if (item) item.qty = Math.max(0, item.qty - 1);
            });

            this.potionsBrewed++;
            Utils.storage.set('potions_brewed', this.potionsBrewed);
            Utils.storage.set('alchemy_inventory', this.inventory);

            // Unlock achievement
            if (window.achievements) {
                window.achievements.unlock('alchemist');
                if (this.potionsBrewed >= 5) {
                    window.achievements.unlock('master_alchemist');
                }
            }
        } else {
            // Failed
            window.notifications.add({
                message: 'The mixture bubbles and fizzles... Unknown recipe!',
                duration: 3000
            });

            // Still consume one ingredient
            const item = this.inventory.find(i => i.name === this.selectedIngredients[0]);
            if (item) item.qty = Math.max(0, item.qty - 1);
            Utils.storage.set('alchemy_inventory', this.inventory);
        }

        // Clear and re-render
        this.selectedIngredients = [];
        container.innerHTML = this.render();
        this.attachEvents(container);
    }
}
