# Emergency Call App

A mobile app for reporting emergencies in Kosovo, built with React Native, Expo SDK 54 and TypeScript. Users report an emergency with their GPS location in a few taps, or call the police, ambulance or fire service directly. The app is available in Albanian, English and Serbian, with light and dark mode.

> **Status: in development.** The screens, emergency reporting flow, direct calling, settings and translations are built. Login and registration are UI only, the profile still shows placeholder data, and reports are sent to a local development API.

## Features

- **Emergency reporting:** a large pulsing button opens the report form. The app gets the user's GPS position (`expo-location`, highest accuracy), turns it into a street address, and lets the user pick a type (car crash, medical, fire, violence, rescue, other) and add details
- **Direct calling:** one tap to call Police (192), Ambulance (194) or Firefighters (193), with a confirmation dialog before the call starts
- **My reports:** a list of reports the user has sent
- **Report confirmation:** a success screen after a report is submitted
- **Medical ID:** blood type, allergies and medical conditions, picked from preset lists
- **Emergency contacts:** a list of personal emergency contacts, managed from settings
- **Settings:** language switch, dark mode, edit profile, help center, privacy policy, log out and delete account
- **Translations:** Albanian (default), English and Serbian with `i18next`
- **Theming:** light and dark color sets kept in Redux

## Screens

| Route | Screen |
| --- | --- |
| `/(tabs)` | Home: SOS button and direct-call services |
| `/(tabs)/my-reports` | Reports the user has sent |
| `/(tabs)/settings` | Settings |
| `/add-report` | Emergency report form with location |
| `/report-success` | Report confirmation |
| `/edit-profile` | Edit profile |
| `/help-center` | FAQ and help |
| `/privacy-policy` | Privacy policy |
| `/login`, `/register` | Sign-in and sign-up |

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React Native 0.81 + Expo SDK 54 |
| UI library | React 19 |
| Language | TypeScript |
| Navigation | Expo Router 6 (bottom tabs) |
| State and data | Redux Toolkit + RTK Query |
| Forms | React Hook Form |
| Location | `expo-location` (GPS and reverse geocoding) |
| Translations | `i18next`, `react-i18next` |
| Other | `expo-haptics`, `expo-image-picker`, `expo-secure-store`, `@react-native-community/datetimepicker`, `react-native-element-dropdown` |

## Project structure

```
src/
  app/
    (tabs)/            # Home (SOS), my reports, settings
    add-report.tsx     # Report form with GPS location
    report-success.tsx
    edit-profile.tsx, help-center.tsx, privacy-policy.tsx
    login.tsx, register.tsx
  components/
    molecules/, organisms/   # Services list, medical ID, emergency contacts, language picker, delete account
    ui/                      # Shared layout components
  constants/           # Colors, emergency types, blood types, allergies, conditions, help center content
  redux/
    services/          # RTK Query: base API and reports endpoints
    modules/theme/     # Light/dark theme slice
  utils/               # i18n setup, date helpers
assets/locales/        # en.json, sq.json, sr.json
```

## Getting started

Requirements: Node.js 20 or newer, and Expo Go, a development build, or an Android/iOS simulator.

```bash
npm install
npx expo start
```

The API address is set in `src/redux/services/api-slice.ts` (`BASE_URL`). It currently points to `http://10.0.2.2:4321`, which is the host machine as seen from the Android emulator. On a real phone, change it to your computer's local IP.

| Script | What it does |
| --- | --- |
| `npm start` | Starts the Expo dev server |
| `npm run android` | Opens the app on Android |
| `npm run ios` | Opens the app on iOS |
| `npm run web` | Runs the app in the browser |
| `npm run lint` | Runs ESLint |

## Roadmap

- [ ] Connect login and registration to the backend, and store tokens in `expo-secure-store`
- [ ] Load the real user profile and medical ID instead of placeholder data
- [ ] Send the signed-in user's ID with each report
- [ ] Notify emergency contacts when a report is sent
- [ ] Move the API URL into environment config
- [ ] Push notifications for report status updates
- [ ] Real-time location sharing during an active emergency

## Related repositories

- `emergency-call-backend`: NestJS + Supabase API
- `emergency-call-dashboard`: Next.js admin dashboard

## License

MIT
