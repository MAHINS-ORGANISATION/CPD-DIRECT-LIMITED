# CPD Direct — Permissions (Google Play / manifest)

This document describes **how permissions are configured in the Expo project** and what to **verify** in the **merged** Android manifest after a release build.

---

## Declared in project configuration

In `app.config.js`, Android is set to:

```json
"permissions": []
```

That means **no extra runtime permission labels** are requested **beyond** what the build tooling and libraries add when the manifest is merged.

---

## What you should check in the release `AndroidManifest.xml`

After `expo prebuild` or your EAS build, open the **merged** manifest (or the **App bundle explorer** in Play Console) and list every `<uses-permission>` entry. The following are **typical** for React Native / Expo release apps, but **only** what appears in **your** built AAB counts for the store form.

**Often present (even with `permissions: []`):**

- **`INTERNET`** — Frequently merged for the JavaScript runtime, dev tooling defaults, or transitive dependencies. Whether your app **uses** network APIs at runtime is separate; the permission may still appear. If your policy is “no network use by the app logic,” document that in the Data safety form and keep the dependency set minimal.

**Not required for the core CPD Direct flows as designed (verify none are added by a library):**

- `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`  
- `READ_CONTACTS` / `WRITE_CONTACTS`  
- `CAMERA`  
- `READ_EXTERNAL_STORAGE` / `READ_MEDIA_*` (unless a future feature adds them)  
- `RECORD_AUDIO`  

---

## Runtime permission prompts

The app is designed so that **normal use** of the described features does **not** require the user to grant dangerous permissions. If a future release adds a feature that needs location, storage, or camera, update:

- `app.config.js` (`android.permissions`),  
- this document,  
- the **Data safety** form,  
- and the in-app Privacy Policy.

---

## iOS (App Store Connect)

Review the **Privacy Nutrition** labels and **purpose strings** separately. The Expo config includes an iOS bundle identifier; any permission usage Descriptions (`NS*UsageDescription`) should be added only when a feature actually uses that API.

---

## Summary for store questionnaires

| Question | Answer (as designed) |
|----------|-------------------------|
| Location | Not used by the described app flows. |
| Contacts | Not used. |
| Camera / Photos | Not used in the described build. |
| Microphone | Not used. |
| Storage (broad) | Not requested for the described build. |

Always **confirm** against the **shipping** AAB after each release.
