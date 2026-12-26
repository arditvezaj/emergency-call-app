# EmergencyCall app

The mobile app (Expo SDK 54, Expo Router) with which people report an emergency
and follow their report. It talks to the EmergencyCall API
(`emergency-call-backend`).

## Start

1. `npm install`
2. `cp .env.example .env` and set `EXPO_PUBLIC_API_URL`. The file explains which
   address to use for a simulator, an emulator and a real phone.
3. `npx expo start`

Restart Expo after changing `.env`. Store builds need an `https://` address.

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

## Checks

```bash
npx tsc --noEmit
npx expo lint
```

## Where things are

| Folder                      | Content                                                   |
| --------------------------- | --------------------------------------------------------- |
| `src/app`                   | Screens (file-based routes)                               |
| `src/components`            | Shared components; `managers` run in the background       |
| `src/redux/services`        | API calls                                                 |
| `src/redux/modules`         | App state, such as unsent reports and location sharing    |
| `src/constants`, `src/utils`| Emergency numbers, statuses, errors, location, phone calls|
| `assets/locales`            | Texts in English, Albanian and Serbian                    |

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
