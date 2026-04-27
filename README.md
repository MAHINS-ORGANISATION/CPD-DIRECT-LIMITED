# CPD Direct

CPD Direct is a professional mobile app (Expo / React Native) for exploring corporate activities, reading articles, managing a structured service order flow, and generating order confirmation PDFs on device. Optional profile and settings are stored locally; the app is designed to avoid unnecessary permissions.

**Repository:** [MAHINS-ORGANISATION/CPD-DIRECT-LIMITED](https://github.com/MAHINS-ORGANISATION/CPD-DIRECT-LIMITED)

| Item | Value |
|------|--------|
| Android application ID | `com.cpddirectlimited.cpddirect` |
| iOS bundle ID | `com.cpddirectlimited.cpddirect` |
| Package manager | npm |
| Runtime | Expo SDK 54 |

## Requirements

- Node.js 20+ (LTS recommended)
- npm

## Setup

```bash
npm install
npx expo start
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on Android |
| `npm run ios` | Open on iOS |
| `npm run lint` | Run ESLint |
| `npm run build:android` | EAS production build for Android (requires Expo account) |

## Configuration

- App config: `app.config.js` (EAS project id, Android SDK 35, R8 / ProGuard via `expo-build-properties`)
- EAS: `eas.json`
- Babel: `babel.config.js` (path alias `@/`)

## Security

- **Do not commit** release keystores (`.jks` / `.keystore`), API secrets, or `google-services.json` with real keys. These paths are listed in `.gitignore`.
- Store Android signing material in **EAS credentials**, a team secrets vault, or encrypted offline backup—not in the repository.

## Licence

Proprietary. All rights reserved unless otherwise stated by CPD Direct Limited / MAHINS-ORGANISATION.

## Contributing

Internal contributors only. Open a branch from `main`, keep commits focused, and run `npm run lint` before opening a pull request.
