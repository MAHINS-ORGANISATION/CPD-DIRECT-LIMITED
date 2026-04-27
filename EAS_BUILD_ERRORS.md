# EAS Build Errors & Solutions

Historical notes from earlier builds, plus what is **fixed in this repository** for **CPD Direct** (`com.cpddirectlimited.cpddirect`).

---

## Fixed in repository (current tree)

| Topic | What we did |
| --- | --- |
| **EAS project** | `app.config.js` exports Expo config; run **`npx eas init`** once (correct Expo account) so `extra.eas.projectId` is written. Optional: `EAS_PROJECT_ID` env for CI. |
| **`expo-build-properties`** | Installed in **`dependencies`** and wired in `app.config.js` (`compileSdkVersion` / `targetSdkVersion` **35**, `buildToolsVersion` **35.0.0**, R8 + shrink, `networkInspector: false`, `extraProguardRules` from `proguard-rules.pro`). |
| **Path aliases (`@/`)** | **`babel.config.js`** with `babel-plugin-module-resolver` (and **`react-native-reanimated/plugin` last**). **`tsconfig.json`**: `baseUrl: "."` + `experiments.tsconfigPaths: true` in app config. |
| **SDK 54 package drift** | Ran **`npx expo install --fix`** so `expo-print`, `expo-sharing`, and `@react-native-async-storage/async-storage` match the installed Expo SDK. **`npx expo-doctor`** should pass. |
| **`NODE_ENV` in `eas.json`** | Production profile does **not** set `env.NODE_ENV` (avoids noise; EAS sets the right mode for bundling). |
| **Version source** | **`eas.json`**: `"appVersionSource": "local"`; Android **`versionCode`** lives in `app.config.js`. |
| **AAB** | **`eas.json`** → `build.production.android.buildType`: **`app-bundle`**. Run: **`npm run build:android`** (or `eas build -p android --profile production`). |
| **IDE / socket leakage in EAS archive** | **`.easignore`** excludes `.cursor/`, `.vscode/`, `*.sock`, caches, etc. **`.gitignore`** ignores the same patterns for commits. |
| **Git root** | Dedicated **`.git` inside this app folder** only. Run **`cd /path/to/cpd-direct` then `git status`**; it must show only this project. If `git` still lists your home directory, you likely have a **`.git` in your user folder** (unsafe)—archive or remove that repo, or work only inside this project path so the nested `.git` here wins. |
| **Image metadata** | Bundle images under `assets/` were processed with **`exiftool -all=`** (strip EXIF); no remote image URLs in UI—only `require()` bundled assets. |

---

## One-time: link EAS and build the AAB

1. **Login:** `npx eas login`
2. **Link project:** `npx eas init` (pick or create the **CPD Direct** project; this injects `projectId` into config).
3. **Android credentials:** `npx eas credentials` (first Play upload: let EAS create a keystore or supply your own).
4. **Build:** `npm run build:android`  
   Non-interactive CI: set **`EAS_PROJECT_ID`** and use a token as per [EAS CI](https://docs.expo.dev/build/building-on-ci/).

---

## Historical issues (reference)

### 1. EAS Credentials Permission Error
**Error:** `Entity not authorized` when running `eas credentials`  
**Description:** Wrong Expo account or missing project access.  
**Solution:** Use the account that owns the project; set `projectId` via `eas init` with that account.

### 2. Expo Build Properties Plugin Error
**Error:** `PluginError: Failed to resolve plugin for module "expo-build-properties"`  
**Solution:** Keep `expo-build-properties` in **dependencies** (not only devDependencies).

### 3. Path Alias Resolution Error
**Error:** `Unable to resolve module @/...` on EAS  
**Solution:** Babel `module-resolver` + `tsconfigPaths` experiment + `tsconfig` `baseUrl` / `paths`.

### 4. Blog Syntax Error
**Error:** `SyntaxError: 'import' and 'export' may only appear at the top level` in `blog.tsx`  
**Solution:** Remove dead code / stray blocks after refactors.

### 5. Expo Doctor Warnings
**Solution:** `npx expo install --fix` and `npx expo-doctor`.

### 6. NODE_ENV Production Warning
**Solution:** Do not set `NODE_ENV: "production"` manually in `eas.json` for production unless you have a specific reason.

### 7. Version Code Warning (remote)
**Error:** `android.versionCode` ignored when `appVersionSource` is remote.  
**Solution:** Use `"appVersionSource": "local"` in `eas.json` and manage `versionCode` in app config.

### 8. Babel Plugin Module Resolver Missing
**Error:** `Cannot find module 'babel-plugin-module-resolver'`  
**Solution:** Add to **dependencies** and configure `babel.config.js`.

---

## Key takeaways

- Build-time plugins used during EAS prebuild/bundling should live in **dependencies** when the remote builder needs them.
- **`@/`** resolution needs **Babel** + **Metro/experiments** alignment.
- Use **`.easignore`** so local IDE and socket files never enter the EAS upload tarball.
