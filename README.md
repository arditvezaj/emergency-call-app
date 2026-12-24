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
- Every text goes through `t()` and needs an entry in all three language files.
