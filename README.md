# 🆘 Conversation Off-Ramp

Your emergency exit from unwanted conversations! When you get stuck talking to someone who won't stop, activate this app to broadcast a highly specific, personalized emergency notification to your phone—providing a perfectly believable (and fake) excuse to immediately leave.

## Features

- **Instant Emergency Activation**: Large, prominent button to trigger your escape
- **8 Realistic Scenarios**: Choose from believable emergencies like:
  - 👨‍👩‍👧‍👦 Family Emergency
  - 💼 Work Crisis
  - 🐕 Pet Emergency
  - 🏠 Home Security Alert
  - 🏥 Doctor Appointment
  - 🚗 Car Trouble
  - 📦 Package Delivery
  - 📅 Urgent Meeting

- **Authentic Alerts**:
  - Realistic sound effects (phone ring, alarm, siren, notification)
  - Vibration patterns that feel genuine
  - On-screen notification display
  - Browser push notifications (with permission)

- **Customizable Settings**:
  - Choose your preferred emergency scenario
  - Toggle sound and vibration on/off
  - All settings saved locally

- **Progressive Web App (PWA)**:
  - Add to home screen for instant access
  - Works offline
  - No app store required
  - Compatible with iOS and Android

## Quick Start

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/conversation-off-ramp.git
   cd conversation-off-ramp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to any static hosting service.

### Installing as PWA

#### On Mobile (iOS/Android):

1. Open the app in your mobile browser
2. **iOS**: Tap the Share button → "Add to Home Screen"
3. **Android**: Tap the menu (⋮) → "Install App" or "Add to Home Screen"
4. The app icon will appear on your home screen for instant access

#### On Desktop:

1. Open the app in Chrome, Edge, or other PWA-compatible browser
2. Look for the install icon (⊕) in the address bar
3. Click "Install"

## How to Use

1. **Choose Your Scenario**: Tap the settings button to browse and select your preferred emergency excuse
2. **Configure Options**: Enable/disable sound and vibration based on your needs
3. **Stay Ready**: Keep the app easily accessible (home screen recommended)
4. **Hit the Button**: When you need an escape, tap the big red emergency button
5. **Make Your Exit**: The app will display a convincing notification with sound/vibration—perfect cover to politely excuse yourself!

## Technology Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **PWA** - Progressive Web App capabilities
- **Web Audio API** - Synthetic sound generation
- **Vibration API** - Realistic haptic feedback
- **Notifications API** - Browser push notifications

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/
│   ├── EmergencyTrigger.tsx    # Main trigger button and notification display
│   ├── EmergencyTrigger.css
│   ├── Settings.tsx             # Settings page for customization
│   └── Settings.css
├── utils/
│   ├── emergencyTrigger.ts     # Emergency activation logic
│   └── soundPlayer.ts          # Sound generation using Web Audio API
├── types.ts                    # TypeScript interfaces
├── defaultScenarios.ts         # Pre-configured emergency scenarios
├── App.tsx                     # Main application component
├── App.css
├── main.tsx                    # Application entry point
└── index.css                   # Global styles
```

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Android Chrome 90+

### Required APIs:
- Web Audio API (sound generation)
- Vibration API (haptic feedback) - optional
- Notifications API (push notifications) - optional
- Service Workers (PWA functionality)

## Privacy

- All data is stored locally in your browser
- No data is sent to any servers
- No analytics or tracking
- No account required
- Works completely offline after first load

## Tips for Maximum Believability

1. **Practice Makes Perfect**: Test the app a few times to get comfortable with the timing
2. **Act the Part**: When the notification appears, look genuinely concerned
3. **Excuse Yourself Politely**: "Oh no, I'm so sorry—I have to take care of this right away"
4. **Move Quickly**: The faster you leave after the alert, the more urgent it seems
5. **Customize Your Scenario**: Choose an emergency that fits your life situation

## Deployment

Deploy to any static hosting service:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## Contributing

Contributions are welcome! Feel free to:
- Add new emergency scenarios
- Improve sound effects
- Enhance UI/UX
- Fix bugs
- Improve documentation

## License

MIT License - Use responsibly and ethically!

## Disclaimer

This app is for entertainment and light-hearted social situations only. Use good judgment and be kind to others. The best way to end a conversation is still honest, direct communication. 😊

---

Made with ❤️ for everyone who's ever been stuck in an endless conversation
