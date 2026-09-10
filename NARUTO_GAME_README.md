# ⚡ Naruto Card Battle Game ⚡

A fast-paced, interactive card battling game featuring characters from the Naruto anime universe!

## 🎮 How to Play

### Getting Started
1. Open `naruto-card-battle.html` in your web browser
2. The game automatically initializes with both players drawing 5 cards
3. Battle to reduce your opponent's HP to 0!

### Game Mechanics

**Your Turn:**
- Click on a card in your hand to select it (the card will highlight in green)
- Click "Play Selected Card" to attack your opponent
- Each card deals random damage based on its attack value (±random bonus)
- After playing a card, you automatically draw a new one from your deck
- Click "End Turn" to let your opponent play

**Opponent's Turn:**
- The opponent automatically plays a random card from their hand
- Damage is calculated the same way as player cards
- After the opponent attacks, it becomes your turn again

**Winning:**
- First player to reduce their opponent's HP to 0 or below wins!
- Your stats (wins, losses, streak) are saved in local storage

### Card Characteristics

Each card has:
- **Name**: Character or jutsu name
- **Type**: Shinobi, Jonin, Akatsuki, Villain, Jutsu, Medical, Support
- **Attack (ATK)**: Damage dealt to opponent (base value)
- **Defense (DEF)**: Not used in battle currently (future feature)
- **Cost**: Reserved for future resource management
- **Special**: Card's special ability name

### Available Characters

#### Main Heroes
- **Naruto** 🟡 - ATK 8, balanced attacker
- **Sasuke** 🔵 - ATK 9, high-powered ninja
- **Sakura** 💚 - ATK 6, healer archetype
- **Kakashi** 🐺 - ATK 9, jonin mentor

#### Villains
- **Itachi** 🦅 - ATK 10, Akatsuki leader
- **Pain** 🔴 - ATK 10, god-like power
- **Orochimaru** 🐍 - ATK 9, forbidden techniques

#### Support
- **Gaara** 🟠 - ATK 8, sand defense
- **Temari** 🌪️ - ATK 7, wind jutsu
- **Kabuto** 💊 - ATK 6, medical specialist
- **Medical Ninja** ⚕️ - ATK 2, healing support
- **Shadow Clone** 👥 - ATK 3, clone technique
- **Substitution** 💨 - ATK 0, evasion
- **Explosive Tag** 💣 - ATK 6, projectile

## 📊 Statistics Tracking

The game tracks your performance:
- **Wins**: Total victories
- **Losses**: Total defeats
- **Current Streak**: Consecutive wins
- **Total Battles**: Sum of wins and losses

All stats are saved to browser local storage and persist between sessions!

## 🎨 Features

- **Dynamic UI**: Glowing Naruto-themed interface with cyan and orange neon effects
- **Real-time Feedback**: Action history shows all moves during battle
- **Health Bars**: Visual representation of both players' HP
- **Card Animations**: Hover effects and selection highlights
- **Deck Management**: Track remaining cards and hand size
- **Game Statistics**: Monitor your battle record
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🔧 Technical Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and grid layout
- **JavaScript (Vanilla)**: Object-oriented game logic with no dependencies

## 📁 File Structure

```
naruto-card-battle.html      # Main game interface and styling
naruto-card-battle.js        # Game logic and mechanics
```

## 🚀 Future Enhancements

- [ ] Card special abilities (Rasengan, Chidori, healing, etc.)
- [ ] Defense mechanics using DEF stat
- [ ] Cost-based resource management (mana/chakra system)
- [ ] Different deck strategies
- [ ] Multiplayer online battles
- [ ] Card collection and unlocking system
- [ ] Difficulty levels and AI improvements
- [ ] Sound effects and background music
- [ ] Achievements and badges
- [ ] Leaderboard system

## 💡 Tips for Winning

1. **Card Value**: Play higher attack cards against strong opponents
2. **Deck Management**: Keep track of your remaining cards
3. **Tempo**: Balance offense and defense in your strategy
4. **Risk/Reward**: Sometimes sacrificing HP for damage is worth it
5. **Pattern Recognition**: Learn the opponent's play style

## 🎌 Naruto References

The game features iconic characters and abilities from the Naruto universe:
- **Rasengan**: Naruto's signature spinning chakra technique
- **Chidori**: Sasuke's electrical attack
- **Tsukuyomi**: Itachi's powerful genjutsu
- **Almighty Push**: Pain's devastating ability
- **Edo Tensei**: Orochimaru's forbidden jutsu
- **Shadow Clone**: Basic ninja duplication technique

## 🎯 Game Balance

Card damage calculation: `base_attack + random(0-5)`

This ensures:
- Some randomness for exciting gameplay
- Stronger cards consistently deal more damage
- No card is guaranteed to win instantly
- Every battle feels unique

## 📝 License

Free to use and modify!

---

**Believe it!** 🍃🍃 Play now and prove your ninja skills! ⚡
