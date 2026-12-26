# Emergency Call App

A mobile app for reporting emergencies in Kosovo, built with React Native, Expo SDK 54 and TypeScript. Users report an emergency with their GPS location in a few taps, or call the police, ambulance or fire service directly. The app is available in Albanian, English and Serbian, with light and dark mode.

## Features

- **Emergency reporting:** a large pulsing button opens the report form. The app gets the user's GPS position (`expo-location`, highest accuracy), turns it into a street address, and lets the user pick a type (car crash, medical, fire, violence, rescue, other) and add details
- **Direct calling:** one tap to call Police (192), Ambulance (194) or Firefighters (193), with a confirmation dialog before the call starts
- **Live reports:** status, timeline and messages from the center, live location sharing, and cancelling a false alarm
- **No connection:** an unsent report is kept on the phone and sent later, next to a call button
- **Notifications:** a list with an unread count, and push notifications that open the report
- **Medical ID:** blood type, allergies, conditions and medications, shown to the center that handles a report
- **Emergency contacts:** saved contacts, with a prefilled text message to them after a report
- **Settings:** language switch, dark mode, edit profile, change password, help center, privacy policy, log out and delete account
- **Translations:** Albanian (default), English and Serbian with `i18next`
- **Theming:** light and dark color sets kept in Redux

## Screens

| Route | Screen |
| --- | --- |
| `/(tabs)` | Home: SOS button and direct-call services |
| `/(tabs)/my-reports` | Reports the user has sent |
| `/(tabs)/settings` | Settings |
| `/add-report` | Emergency report form with location |
| `/report/[id]` | One report with live status |
| `/pending-report` | A report that is not sent yet |
| `/notifications` | Notifications |
| `/edit-profile`, `/change-password` | Profile and password |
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
| Push notifications | `expo-notifications` |
| Translations | `i18next`, `react-i18next` |
| Other | `expo-haptics`, `expo-image-picker`, `expo-secure-store`, `expo-sms`, `@react-native-community/datetimepicker`, `react-native-element-dropdown` |

## Project structure

```
src/
  app/                 # Screens (file-based routes)
  components/          # Shared components; managers/ run in the background
  hooks/               # Location, unsent reports, push registration
  constants/           # Emergency numbers, report statuses, medical lists, colors
  redux/
    services/          # API calls (RTK Query)
    modules/           # App state, such as unsent reports and location sharing
  utils/               # Translations, errors, location, phone calls, push
assets/locales/        # en.json, sq.json, sr.json
```

## Getting started

Requirements: Node.js 20 or newer, and Expo Go, a development build, or an Android/iOS simulator.

1. `npm install`
2. `cp .env.example .env` and set `EXPO_PUBLIC_API_URL`. The file explains which
   address to use for a simulator, an emulator and a real phone.
3. `npx expo start`

Restart Expo after changing `.env`. Store builds need an `https://` address.

| Script | What it does |
| --- | --- |
| `npm start` | Starts the Expo dev server |
| `npm run android` | Opens the app on Android |
| `npm run ios` | Opens the app on iOS |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Checks the types |

## Push notifications

The app tells the user about a new status or message, also when it is closed.
This needs a one-time setup:

1. `npx eas-cli@latest init` creates the Expo project and writes its
   `extra.eas.projectId` to `app.json`. Without it the app runs without push.
2. Add the FCM (Android) and APNs (iOS) credentials:
   https://docs.expo.dev/push-notifications/push-notifications-setup/
3. Use a development or store build. Expo Go on Android has no push support.

The app asks for permission on the report screen once a center has the report,
never while somebody is still trying to get help.

## Rules worth knowing

- A report counts as sent only after the server confirmed it. Until then it is
  kept on the phone and shown as "Not sent yet", next to a call button.
- Before an unsent report is sent again, the app checks whether the server
  already has it. After 10 minutes it asks the user first.
- Coordinates `0,0` mean "location unknown".
- The live location is sent only while a report is open and the app is on the
  screen. The user can stop it.
- Push texts never show the emergency type or a message, because others can read
  the lock screen.
- Every text goes through `t()` and needs an entry in all three language files.

## Related repositories

- [`emergency-call-backend`](https://github.com/arditvezaj/emergency-call-backend): NestJS + Supabase API
- [`emergency-call-dashboard`](https://github.com/arditvezaj/emergency-call-dashboard): Next.js dashboard for emergency centers

## License

[MIT](LICENSE)
