# Water Log

A React Native app in TypeScript, built with Expo (SDK 58, React Native 0.88).

- **Here (Build Apps):** the Preview runs the app for the web (`npm run dev` → Expo's web server on port 3000),
  and the Terminal runs the tests (`npm test`, Jest + React Native Testing Library) and the type check
  (`npm run typecheck`).
- **Android:** GitHub Actions (`.github/workflows/react-native.yml`) runs the checks, generates the native
  project with `expo prebuild` and builds a debug APK, uploaded as an artifact. The GitHub panel's Android
  builds (Build APK) can also build signed APKs from the same repository.
- **iOS:** needs a Mac with Xcode (`npx expo run:ios`); it is not built here.

Native settings (app name, package id, permissions, icons) live in `app.json`; the `android/` and `ios/`
folders are generated from it and are not kept in the repository.

Locally:

```bash
npm install
npx expo start        # scan the QR code with Expo Go, or press a / i / w
npm test
npm run typecheck
```
