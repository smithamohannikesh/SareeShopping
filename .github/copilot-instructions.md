## Quick context for AI coding agents

- Project type: React Native app (React Native v0.81.4) with both Android and iOS native projects under `android/` and `ios/`.
- JS entry: `App.js` (simple Google Sign-In example). Some TypeScript artifacts exist (e.g. `tsconfig.json` and `__tests__/App.test.tsx`) but the app code here uses plain JS.
- Package scripts: see `package.json` — `npm start` (Metro), `npm run android`, `npm run ios`, `npm test`, `npm run lint`.
- Node engine: project expects Node >= 20.

## Big-picture architecture notes

- Single React Native application that runs across Android and iOS. Native code lives in `android/` and `ios/` and is managed by the React Native CLI and CocoaPods for iOS.
- App surface: `App.js` renders UI and contains Google Sign-In wiring. Native integrations are via installed native modules (for example `@react-native-google-signin/google-signin`).
- Networking and auth: `App.js` calls `authAPI.validateToken(...)` and `handlePostLoginData(...)` — these functions are referenced but not present in the same file. Expect networking and app state handling to live in a separate module (search for `authAPI` or `handlePostLoginData` when implementing fixes).

## Developer workflows (explicit commands and gotchas)

- Start Metro: `npm start` (root). Always start Metro in a separate terminal before running emulators.
- Android: `npm run android` — ensures Metro + RN CLI build. Make sure Android SDK and emulator are configured per RN docs.
- iOS: before `npm run ios` run CocoaPods if native deps changed:
  - `bundle install` (first time to install CocoaPods via bundler)
  - `bundle exec pod install` in `ios/` after native dependency changes
- Tests: `npm test` runs Jest. There is a TypeScript test at `__tests__/App.test.tsx` so Jest + ts-jest (or Babel) config must be preserved when changing test files.
- Linting: `npm run lint` uses ESLint at repo root.

## Project-specific conventions & patterns

- Mixed JS/TS setup: repository has `tsconfig.json` but main app file is `App.js`. When adding new code prefer the repo's prevailing style (JS in app code). If you add TypeScript, update `tsconfig.json` and ensure build/test configs reflect it.
- Environment/config values: `App.js` expects constants like `GOOGLE_WEB_CLIENT_ID`, `GOOGLE_ANDROID_CLIENT_ID`, and `GOOGLE_IOS_CLIENT_ID` in scope. They are not defined in that file — treat them as environment or build-time placeholders. Do not hardcode secrets; follow existing repo patterns for secrets (search for `.env` or docs). If missing, add a small README note and a `.env.example` instead of inlining real credentials.
- Native module usage: when adding/removing native packages, update iOS pods (`pod install`) and rebuild native projects. Android may require Gradle sync.

## Integration points & external dependencies to watch

- `@react-native-google-signin/google-signin` — ensures Google auth flows and native configuration; Android requires configuration in native `android/` manifests and iOS in `Info.plist`/URL types.
- Hermes and native libs: iOS `Pods/` contains many native dependencies; changes to C++/native deps typically require `pod install` and Xcode clean/build.
- Auth server: `authAPI.validateToken(...)` suggests a backend validation call. Check networking module (if present) for base URL, interceptors, and error handling patterns.

## Concrete examples to reference when editing code

- Add new RN screen: add a new file under project root (or `src/` if present), import into `App.js` or navigator. Follow simple styling pattern used in `App.js` (`StyleSheet.create({ ... })`).
- Modify Google Sign-In flow: `App.js` shows `GoogleSignin.configure({...})` and `GoogleSignin.signIn()` usage — keep configuration keys pulled from environment and mirror the existing async/try/catch + loading/error state pattern.
- Tests: update `__tests__/App.test.tsx` when you alter `App` exports or component tree.

## What not to change without double-checking

- Don’t change native build helpers (Gradle, Podfile) without validating a native build. If you modify native deps, run `bundle exec pod install` and a quick native build on both platforms.
- Avoid committing real credentials. For CI, expect secrets to be injected by environment.

## Where to look next (quick file pointers)

- `App.js` — main JS entry and Google Sign-In example.
- `package.json` — scripts & engine (Node >= 20).
- `android/` and `ios/` directories — native integration points and signing/debug keystores.
- `__tests__/App.test.tsx` and `jest.config.js` — test configuration.

If any of the referenced files (auth modules, env handling, or native configuration) are missing or unclear, tell me which area you want me to inspect next and I will expand the instructions or implement a small follow-up (for example add `.env.example`, add a missing `authAPI` stub, or wire a simple navigator).
