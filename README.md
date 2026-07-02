# Mzansi Life 🇿🇦

A mobile life simulation game inspired by BitLife, uniquely tailored to the South African experience. Play through a character's life from age 0 to 120+ with choices that matter.

## Features 🎮

- **Character Creation**: Create your own South African character
- **Life Simulation**: Experience age 0-120+ with realistic life events
- **South African Careers**: 12+ authentic SA-based career paths
- **Education System**: Choose from government, private, or tertiary institutions
- **Life Events**: Random events that affect your stats and wealth
- **Provincial Events**: Experience South Africa-specific challenges (load-shedding, water shortage, etc.)
- **Relationship Management**: Build friendships, romantic relationships, and family
- **Business Ventures**: Start your own business and manage profits
- **Offline Gameplay**: Play completely offline on your mobile device
- **Save System**: Multiple save slots for different characters

## Tech Stack 🛠️

- **Framework**: React Native with Expo
- **State Management**: Zustand
- **Storage**: AsyncStorage (offline)
- **Language**: TypeScript
- **UI**: React Native built-in components + Ionicons

## Quick Start 🚀

### Prerequisites

- Node.js 16+ installed
- npm or yarn
- Expo Go app installed on your mobile device

### Installation

1. Clone the repository:
```bash
git clone https://github.com/samkelojmspetse-commits/Mzansi-Life-.git
cd Mzansi-Life-
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
xpo start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

### Running on specific platforms

```bash
# iOS
npm run ios

# Android
npm run android

# Web (experimental)
npm run web
```

## Project Structure 📁

```
src/
├── components/          # Reusable UI components
├── data/               # Game data (careers, schools, events)
├── screens/            # App screens (Game, Stats, Careers, Settings)
├── store/              # Zustand game state
├── types/              # TypeScript type definitions
└── utils/              # Utilities (game engine, event generator)
```

## Game Data 📊

### Careers Available

- Mining Engineer (R85,000)
- Medical Doctor (R75,000)
- Attorney (R70,000)
- Software Developer (R65,000)
- Chartered Accountant (R60,000)
- Entrepreneur (Variable)
- Teacher (R35,000)
- Electrician (R45,000)
- Sales Executive (R40,000)
- Registered Nurse (R38,000)
- Farmer (R30,000)
- Tourism Guide (R25,000)

### South African Schools

- Government Primary/Secondary (Free)
- Private Primary/Secondary (Premium)
- Wits, UCT, UKZN (Top Universities)
- TVET Colleges (Vocational)

### Life Phases

- **0-5**: Infant
- **5-12**: Child
- **13-17**: Teenager
- **18-29**: Young Adult
- **30-49**: Adult
- **50-69**: Senior
- **70+**: Elderly

## Character Stats 📈

Each character has 6 main stats (0-100):

- **Health**: Affects longevity and medical events
- **Happiness**: Influenced by life choices and relationships
- **Stress**: Increased by negative events, decreased by relaxation
- **Intelligence**: Affects education success and career advancement
- **Charisma**: Affects relationship building and sales careers
- **Work Ethic**: Affects career progression and income

## Events System 🎲

Random events occur throughout your life:

- **Career**: Promotions, job loss, salary increases
- **Health**: Accidents, illnesses, check-ups
- **Relationship**: Meeting people, break-ups
- **Financial**: Tax refunds, unexpected bills, investments
- **Provincial**: Load-shedding, water shortage, economic booms

## Offline Play 📱

Once loaded in Expo Go, the game works completely offline:

1. Load the app on your phone
2. Play without internet connection
3. Your progress is saved locally
4. No data is sent to external servers

## Building for Production 📦

### Android APK

```bash
npm run android
# Follow prompts to build APK
```

### iOS App

```bash
npm run ios
# Follow prompts to build IPA
```

## Contributing 🤝

Contributions welcome! Areas to improve:

- More career paths
- Additional life events
- Business management system
- Relationship mechanics
- Graphics and animations
- Localization (Zulu, Xhosa, Afrikaans)

## License 📜

BSD 3-Clause License - See LICENSE file for details

## Future Roadmap 🚀

- [ ] Multiplayer/Leaderboards (cloud sync)
- [ ] Pet ownership system
- [ ] Real estate management
- [ ] Stock market trading
- [ ] Crime system
- [ ] Religion/Spirituality
- [ ] Travel system
- [ ] More South African content (cities, landmarks, historical events)
- [ ] Graphics/Visual improvements
- [ ] Achievement system
- [ ] Difficulty settings

## Support 💬

For issues or suggestions, please open a GitHub issue.

---

**Made with ❤️ in South Africa 🇿🇦**
