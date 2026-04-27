# CPD Direct — Google Play Console Help (form answers)

**Source:** `package.json`, `app.config.js`, `context/app-context.tsx`, and app screens (Expo SDK 54, no `expo-localization` / no location APIs in code).  
**Use:** Copy the **Answer** blocks into the form. Descriptive fields are **700 characters or fewer** each, unless noted.

---

## Your app’s core functionality

### 1. Does your app function differently based on a user’s geolocation or language? If yes, why? *

**Answer (repeat for questions 9):**

No. The app does not use device geolocation, regional routing, or language packs. All users get the same screens: onboarding, activities, blog, order flow, profile, and local PDF generation. The interface copy is English. Order PDFs format timestamps using a fixed en-GB locale in code for consistency only; that does not change app features, pricing, or availability by country.

*(Character count: 398)*

---

### 2. Have you uploaded all Proof of Permission for any intellectual property that appears in your app? *

**Answer (repeat for question 10):**

Upload documentation that matches your situation:

- If **all** imagery, the app name, and text are your own or you hold a **written licence** from the rights holder, answer **Yes** and attach those proofs (or a single pack covering logos, photos, and marketing text).
- If any asset is still pending clearance, answer **No** only until you can upload, or replace that asset with one you control.

**Codebase note:** The app uses **bundled** images under `assets/images/` and first-party copy in `constants/content.ts`. It does not embed third-party music, video, or unlicensed brand logos in code. **@expo/vector-icons** (Expo) and system fonts are used under their normal open-source / platform terms. You remain responsible to prove rights for **your** photos and branding used in the store listing and the binary.

---

## User data, 3rd party code, and SDKs

### 3. What SDKs does your app use and why? *

**Answer:**

Expo SDK 54 (React Native) core: app lifecycle, config, router, splash, status bar, fonts, system UI. expo-image: display bundled assets. expo-print and expo-sharing: create and share PDFs. expo-haptics: light UI feedback. expo-linking and expo-web-browser: mailto and external links. AsyncStorage: local theme, onboarding, optional profile. React Navigation, react-native-screens, safe-area-context, gesture-handler, reanimated, worklets: navigation and UI motion. @expo/vector-icons: standard UI icons. No analytics, ad mediation, or social-login SDKs in package.json for this build.

*(Character count: 499)*

---

### 4. Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies. *

**Answer:**

We only add dependencies from **npm** (lockfile: `package-lock.json`) and prefer **Expo**-maintained and **well-known** React Native libraries. We review the Data safety and permission implications of new packages before release, run **Expo Doctor** and production builds, and follow **Expo** and **Google Play** policy updates. The app stores optional data locally via AsyncStorage and does not add advertising SDKs in the current configuration. We update dependencies for security fixes and re-check the merged Android manifest and Data safety form after each release.

*(Character count: 456)*

---

## Content and demo

### 5. Intellectual property

**Notes (not a single form field):** Ensure your **store graphics**, **app icon**, and **in-app images** are owned or licensed. Keep a folder of licence PDFs and contributor assignments for the team.

---

### 6. Please select the statement that applies to you: *

Choose the option closest to your legal situation (wording on the form may vary):

- Prefer: **I confirm that I have all rights to the content in my app** (or the Play Console equivalent), if your organisation created or **licences** all assets and copy in the binary and listing.

If you use **only** open-source / Expo-supplied icon fonts and your own or licensed imagery, that option is usually appropriate. If unsure, get legal review before submitting.

---

### 7. Please upload a video demo of your app *

The form cannot be completed without a file. **Record a short screen capture** (no emojis in the file name if the form rejects them), for example:

1. Cold start through **onboarding** (or skip).  
2. **Home** and one **Activity** / **Article** open.  
3. **Order** flow: select options and show review.  
4. **Profile** (optional fields).  
5. **Generate PDF** and **share** sheet (or save), if you are comfortable doing so on a test device.  
6. **Settings** (theme toggle) and **App info** (version).

**Length:** follow Google’s current maximum (often 30 seconds–2 minutes; check the upload tool). **Audio:** not required; mute if preferred.

---

## Developer account and core functionality (repeat)

### 8. Did somebody register this developer account on your behalf? If so, please explain why. *

**Answer (edit to your facts):**

**If you registered yourself:**  
No. I registered this Google Play developer account myself.

**If an agency or colleague registered for your organisation (example):**  
Yes. [Name / company] set up the account for [CPD Direct Limited] under our instruction so we could publish the app; I am the authorised contact and manage the account.

*(Replace brackets; keep under 700 characters.)*

---

### 9. Does your app function differently based on a user’s geolocation or language? If yes, why? *

**Same as question 1** (copy the block above).

---

### 10. Have you uploaded all Proof of Permission for any intellectual property that appears in your app? *

**Same as question 2** (copy your Yes/No and attach files as required).

---

## App facts (for your reference in other Play forms)

| Topic | In this codebase |
|--------|------------------|
| **Login wall** | No cloud login. Optional **local** profile; onboarding can be skipped. |
| **Geolocation** | No `expo-location` or location APIs found. |
| **i18n** | No `expo-localization`; UI strings are English. |
| **Permissions** | `android.permissions: []` in `app.config.js`; always verify the **merged** manifest after build. |
| **Third-party IP in code** | Bundled images and original-style copy; vector icons via Expo. |

*This file is guidance only; it is not legal advice.*
