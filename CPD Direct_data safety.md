# CPD Direct — Google Play Data safety (form guidance)

Use this as a reference when completing the **Data safety** section in Play Console. Answer each question based on **what the app actually does today** (local profile and settings via AsyncStorage, no developer-operated backend for this app). If you add analytics, accounts, or cloud sync later, update the form and this document.

---

## Data collection and security

**Does your app collect or share any of the required user data types?**

- Treat **optional profile and order-related text** (name, email, role, notes, and similar fields entered in the app) as **user-provided content** only if your build **sends** that data to your servers. For the current design, that data is intended to stay **on the device** (local storage). In that case, indicate that you **do not collect** this information on your servers for the listed purposes, or use the Play Console options for **on-device processing** where available.
- **No** dedicated location, contacts, SMS, call log, photos, microphone, or calendar collection for the core app described in the project configuration.
- **No** in-app advertising SDKs or user-level analytics are part of the documented app scope; if you add any SDK, declare it and link to its data practices.

**Is all of the user data collected by your app encrypted in transit?**

- If the app **does not transmit** personal data to your backend, this may be **not applicable** or **yes** for any minimal technical traffic (for example, HTTPS for store or library checks). Confirm against your **release** network behavior.

**Which of the following methods of account creation does your app support?** 

- The app is designed **without** a mandatory user account for the features described in the product. Select the option that matches your shipping build (for example, no account / local-only).

**Can users request that their data be deleted?**

- Users can clear app data or uninstall the app to remove locally stored profile and settings on the device. If you do not operate a cloud account for this product, describe **local deletion** and **uninstall** as the primary means.

---

## Data types (check only what applies to data you **collect** or **share**)

For each type, Play Console asks **whether** data is collected, **why**, and **whether** it is optional, etc. Below is a practical mapping for **CPD Direct** as a **local-first** app with **no developer server** receiving user content.

| Category | Typical answer for this app |
|----------|----------------------------|
| **Location** | Not collected for the described build. |
| **Personal info** (e.g. name, email, user IDs) | If **only** stored on-device and **not** sent to you, align with Play’s current wording for **on-device / not collected by the developer**. If you later sync to a server, declare name, email, etc. and the purpose (e.g. account, support). |
| **Financial info** | Not collected in-app for the described scope. |
| **Health and fitness** | Not collected. |
| **Messages** | Not collected (no in-app messaging backend described). |
| **Photos and videos** | Not collected for the described build. |
| **Audio files** | Not collected. |
| **Files and docs** | PDFs are **generated on device**; not uploaded to your servers in the described design. |
| **Calendar** | Not collected. |
| **Contacts** | Not collected. |
| **App activity** | No first-party analytics in the described scope; if you add it, declare. |
| **Web browsing** | Only if a future build embeds browsing that reports URLs to you. |
| **App info and performance** | Declare only if you integrate crash or performance tools that **send** data to a third party. |
| **Device or other IDs** | Not used for advertising or server-side profiling in the described scope. |

---

## Data usage and handling (for any declared data)

- **Purpose:** If you only process data **on device**, use the form’s explanations to state **app functionality** (e.g. showing profile, generating a PDF) and **not** “advertising or marketing” unless you add that.
- **Sharing:** If you do **not** share user data with third parties, state that. If you add email support tools or cloud backup later, update **Sharing** and link to the updated privacy policy.

---

## After each release

Re-open **Data safety** when you change dependencies (new modules may add permissions or network behavior) or add sign-in, backup, or analytics.
