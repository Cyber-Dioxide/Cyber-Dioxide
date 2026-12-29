// Naruto Card Battle Game
class NarutoBattle {
    constructor() {
        this.characters = [
            // Main Characters
            { name: 'Naruto', emoji: '🟡', type: 'Shinobi', attack: 8, defense: 5, cost: 5, special: 'Rasengan' },
            { name: 'Sasuke', emoji: '🔵', type: 'Shinobi', attack: 9, defense: 6, cost: 6, special: 'Chidori' },
            { name: 'Sakura', emoji: '💚', type: 'Shinobi', attack: 6, defense: 8, cost: 4, special: 'Punch' },
            { name: 'Kakashi', emoji: '🐺', type: 'Jonin', attack: 9, defense: 9, cost: 8, special: 'Sharingan' },
            
            // Akatsuki
            { name: 'Itachi', emoji: '🦅', type: 'Akatsuki', attack: 10, defense: 7, cost: 9, special: 'Tsukuyomi' },
            { name: 'Pain', emoji: '🔴', type: 'Akatsuki', attack: 10, defense: 8, cost: 10, special: 'Almighty Push' },
            
            // Sand Village
            { name: 'Gaara', emoji: '🟠', type: 'Shinobi', attack: 8, defense: 9, cost: 7, special: 'Sand' },
            { name: 'Temari', emoji: '🌪️', type: 'Shinobi', attack: 7, defense: 6, cost: 5, special: 'Wind' },
            
            // Sound Village
            { name: 'Orochimaru', emoji: '🐍', type: 'Villain', attack: 9, defense: 7, cost: 8, special: 'Edo Tensei' },
            { name: 'Kabuto', emoji: '💊', type: 'Medical', attack: 6, defense: 7, cost: 4, special: 'Heal' },
            
            // Support Cards
            { name: 'Shadow Clone', emoji: '👥', type: 'Jutsu', attack: 3, defense: 2, cost: 2, special: 'Clone' },
            { name: 'Substitution', emoji: '💨', type: 'Jutsu', attack: 0, defense: 5, cost: 1, special: 'Dodge' },
            { name: 'Medical Ninja', emoji: '⚕️', type: 'Support', attack: 2, defense: 4, cost: 2, special: 'Heal +3' },
            { name: 'Explosive Tag', emoji: '💣', type: 'Jutsu', attack: 6, defense: 0, cost: 3, special: 'Boom' },
        ];

        this.gameState = {
            playerHealth: 100,
            opponentHealth: 100,
            playerHand: [],
            opponentHand: [],
            playerDeck: [],
            opponentDeck: [],
            currentTurn: 'player',
            selectedCard: null,
            gameActive: true,
            turnCount: 0,
            totalDamageDealt: 0,
            totalDamageTaken: 0,
            cardsPlayed: 0,
            wins: parseInt(localStorage.getItem('narutoBattleWins') || '0'),
            losses: parseInt(localStorage.getItem('narutoBattleLosses') || '0'),
            streak: parseInt(localStorage.getItem('narutoBattleStreak') || '0'),
        };

        this.initializeGame();
        this.setupEventListeners();
        this.updateUI();
    }

    initializeGame() {
        // Create shuffled deck for both players
        this.gameState.playerDeck = this.createDeck();
        this.gameState.opponentDeck = this.createDeck();

        // Draw initial hand
        this.gameState.playerHand = [];
        this.gameState.opponentHand = [];

        for (let i = 0; i < 5; i++) {
            this.drawCard('player');
            this.drawCard('opponent');
        }

        this.gameState.currentTurn = 'player';
        this.gameState.turnCount = 1;
        this.gameState.gameActive = true;
        this.gameState.selectedCard = null;
        this.gameState.totalDamageDealt = 0;
        this.gameState.totalDamageTaken = 0;
        this.gameState.cardsPlayed = 0;
        this.updateUI();
        this.addLog('Game started!', 'Game');
    }

    createDeck() {
        const deck = [];
        for (let i = 0; i < 3; i++) {
            this.characters.forEach(char => {
                deck.push({ ...char });
            });
        }
        return this.shuffleArray(deck);
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    drawCard(player) {
        const deck = player === 'player' ? this.gameState.playerDeck : this.gameState.opponentDeck;
        const hand = player === 'player' ? this.gameState.playerHand : this.gameState.opponentHand;

        if (deck.length > 0) {
            hand.push(deck.pop());
            return true;
        }
        return false;
    }

    setupEventListeners() {
        document.getElementById('playBtn').addEventListener('click', () => this.playCard());
        document.getElementById('endTurnBtn').addEventListener('click', () => this.endTurn());
        document.getElementById('newGameBtn').addEventListener('click', () => this.newGame());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.newGame());
    }

    selectCard(cardIndex) {
        if (this.gameState.currentTurn !== 'player' || !this.gameState.gameActive) return;

        this.gameState.selectedCard = this.gameState.selectedCard === cardIndex ? null : cardIndex;
        this.renderPlayerCards();
    }

    playCard() {
        if (this.gameState.selectedCard === null || this.gameState.currentTurn !== 'player') {
            return;
        }

        const card = this.gameState.playerHand[this.gameState.selectedCard];
        const damage = card.attack + Math.floor(Math.random() * 5);

        this.gameState.opponentHealth = Math.max(0, this.gameState.opponentHealth - damage);
        this.gameState.totalDamageDealt += damage;
        this.gameState.cardsPlayed++;

        this.addLog(`Player played ${card.name} and dealt ${damage} damage!`, 'Player');

        // Remove card from hand
        this.gameState.playerHand.splice(this.gameState.selectedCard, 1);
        this.gameState.selectedCard = null;

        // Draw new card
        const drewCard = this.drawCard('player');
        if (!drewCard) {
            this.addLog('Player deck is empty!', 'Game');
        }

        // Check for win
        if (this.gameState.opponentHealth <= 0) {
            this.endGame(true);
            return;
        }

        this.updateUI();
        document.getElementById('playBtn').disabled = true;
    }

    endTurn() {
        this.gameState.currentTurn = 'opponent';
        this.gameState.turnCount++;
        document.getElementById('battleMessage').textContent = 'Opponent is thinking...';
        document.getElementById('turnIndicator').textContent = `Turn ${this.gameState.turnCount} - Opponent's Turn`;

        setTimeout(() => this.opponentTurn(), 1500);
    }

    opponentTurn() {
        if (!this.gameState.gameActive) return;

        // Opponent picks random card
        if (this.gameState.opponentHand.length > 0) {
            const randomIndex = Math.floor(Math.random() * this.gameState.opponentHand.length);
            const card = this.gameState.opponentHand[randomIndex];
            const damage = card.attack + Math.floor(Math.random() * 5);

            this.gameState.playerHealth = Math.max(0, this.gameState.playerHealth - damage);
            this.gameState.totalDamageTaken += damage;

            this.addLog(`Opponent played ${card.name} and dealt ${damage} damage!`, 'Opponent');

            // Remove card from opponent's hand
            this.gameState.opponentHand.splice(randomIndex, 1);

            // Draw new card
            const drewCard = this.drawCard('opponent');
            if (!drewCard) {
                this.addLog('Opponent deck is empty!', 'Game');
            }

            // Check for loss
            if (this.gameState.playerHealth <= 0) {
                this.endGame(false);
                return;
            }
        }

        this.gameState.currentTurn = 'player';
        document.getElementById('battleMessage').textContent = 'Your turn!';
        document.getElementById('turnIndicator').textContent = `Your Turn`;

        this.updateUI();
    }

    endGame(playerWon) {
        this.gameState.gameActive = false;

        if (playerWon) {
            this.gameState.wins++;
            this.gameState.streak++;
            localStorage.setItem('narutoBattleWins', this.gameState.wins);
            localStorage.setItem('narutoBattleStreak', this.gameState.streak);
            document.getElementById('gameOverTitle').textContent = '⚡ VICTORY! ⚡';
            document.getElementById('gameOverMessage').textContent = 'You defeated your opponent!';
            this.addLog('🎉 Player Victory!', 'Game');
        } else {
            this.gameState.losses++;
            this.gameState.streak = 0;
            localStorage.setItem('narutoBattleLosses', this.gameState.losses);
            localStorage.setItem('narutoBattleStreak', this.gameState.streak);
            document.getElementById('gameOverTitle').textContent = 'DEFEAT...';
            document.getElementById('gameOverMessage').textContent = 'Better luck next time!';
            this.addLog('💔 Opponent Victory!', 'Game');
        }

        document.getElementById('statsPlayerDamage').textContent = this.gameState.totalDamageDealt;
        document.getElementById('statsOpponentDamage').textContent = this.gameState.totalDamageTaken;
        document.getElementById('statsCardsPlayed').textContent = this.gameState.cardsPlayed;

        document.getElementById('gameOver').classList.add('active');
        this.updateStats();
    }

    newGame() {
        document.getElementById('gameOver').classList.remove('active');
        this.gameState = {
            playerHealth: 100,
            opponentHealth: 100,
            playerHand: [],
            opponentHand: [],
            playerDeck: [],
            opponentDeck: [],
            currentTurn: 'player',
            selectedCard: null,
            gameActive: true,
            turnCount: 0,
            totalDamageDealt: 0,
            totalDamageTaken: 0,
            cardsPlayed: 0,
            wins: this.gameState.wins,
            losses: this.gameState.losses,
            streak: this.gameState.streak,
        };
        this.initializeGame();
    }

    updateUI() {
        this.renderPlayerCards();
        this.renderOpponentCards();
        this.updateHealthBars();
        this.updateDeckInfo();
        this.updateButtonStates();
    }

    renderPlayerCards() {
        const container = document.getElementById('playerCards');
        container.innerHTML = '';

        this.gameState.playerHand.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = `card ${this.gameState.selectedCard === index ? 'selected' : ''}`;
            cardEl.innerHTML = `
                <div class="card-name">${card.name}</div>
                <div class="card-image">${card.emoji}</div>
                <div class="card-stats">
                    <div class="stat">
                        <span class="stat-label">ATK:</span>
                        <span class="stat-value">${card.attack}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">DEF:</span>
                        <span class="stat-value">${card.defense}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">COST:</span>
                        <span class="stat-value">${card.cost}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">TYPE:</span>
                        <span class="stat-value">${card.type}</span>
                    </div>
                </div>
                <div class="card-type">${card.special}</div>
            `;
            cardEl.addEventListener('click', () => this.selectCard(index));
            container.appendChild(cardEl);
        });

        if (this.gameState.playerHand.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'empty-card';
            emptyEl.textContent = '🂡';
            container.appendChild(emptyEl);
        }
    }

    renderOpponentCards() {
        const container = document.getElementById('opponentCards');
        container.innerHTML = '';

        for (let i = 0; i < this.gameState.opponentHand.length; i++) {
            const cardEl = document.createElement('div');
            cardEl.className = 'card disabled';
            cardEl.innerHTML = `
                <div class="card-name">?</div>
                <div class="card-image">🂠</div>
                <div class="card-stats">
                    <div class="stat">
                        <span class="stat-label">ATK:</span>
                        <span class="stat-value">?</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">DEF:</span>
                        <span class="stat-value">?</span>
                    </div>
                </div>
            `;
            container.appendChild(cardEl);
        }

        if (this.gameState.opponentHand.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'empty-card';
            emptyEl.textContent = '🂡';
            container.appendChild(emptyEl);
        }
    }

    updateHealthBars() {
        const playerPercent = Math.max(0, (this.gameState.playerHealth / 100) * 100);
        const opponentPercent = Math.max(0, (this.gameState.opponentHealth / 100) * 100);

        document.getElementById('playerHealthFill').style.width = playerPercent + '%';
        document.getElementById('playerHealth').textContent = `${this.gameState.playerHealth} HP`;
        document.getElementById('playerHealthText').textContent = `${this.gameState.playerHealth}/100`;

        document.getElementById('opponentHealthFill').style.width = opponentPercent + '%';
        document.getElementById('opponentHealth').textContent = `${this.gameState.opponentHealth} HP`;
        document.getElementById('opponentHealthText').textContent = `${this.gameState.opponentHealth}/100`;
    }

    updateDeckInfo() {
        document.getElementById('playerCardCount').textContent = this.gameState.playerHand.length;
        document.getElementById('playerDeckCount').textContent = this.gameState.playerDeck.length;
        document.getElementById('opponentCardCount').textContent = this.gameState.opponentHand.length;
        document.getElementById('opponentDeckCount').textContent = this.gameState.opponentDeck.length;
    }

    updateButtonStates() {
        const playBtn = document.getElementById('playBtn');
        const endTurnBtn = document.getElementById('endTurnBtn');

        playBtn.disabled = this.gameState.selectedCard === null || 
                          this.gameState.currentTurn !== 'player' || 
                          !this.gameState.gameActive;
        
        endTurnBtn.disabled = this.gameState.currentTurn !== 'player' || 
                             !this.gameState.gameActive;
    }

    updateStats() {
        document.getElementById('winsCounter').textContent = this.gameState.wins;
        document.getElementById('lossesCounter').textContent = this.gameState.losses;
        document.getElementById('streakCounter').textContent = this.gameState.streak;
        document.getElementById('totalBattlesCounter').textContent = this.gameState.wins + this.gameState.losses;
    }

    addLog(message, type) {
        const history = document.getElementById('actionHistory');
        const logEl = document.createElement('div');
        logEl.className = `action-log log-${type.toLowerCase()}`;
        logEl.textContent = `${message}`;
        history.appendChild(logEl);
        history.scrollTop = history.scrollHeight;

        // Keep only last 10 entries
        const logs = history.querySelectorAll('.action-log');
        if (logs.length > 10) {
            logs[0].remove();
        }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new NarutoBattle();
});
