---
# プライバシーポリシー（要件 F-PG-12・BR-04）の英語の版。日本語の版（src/pages/apps/quickworklog/privacy.md）が正（要件 C-03）。
# 日本語の版を直したら、同じ時期にこの版も直す
layout: ../../../../layouts/AppPage.astro
app: quickworklog
legal: true
title: Privacy policy
description: QuickWorkLog's policy on the information it handles and how it is used, stored and deleted.
---

MeowScope (the "Operator") sets out the following policy regarding the information handled by the app "QuickWorkLog" (Japanese name: サクッと勤怠; the "App").

## 1. Basic approach

- The App does not create accounts, and the Operator does not run a server for it
- Your work records (clock-in and clock-out times, tags, tasks, notes, rates, etc.) and settings are stored only on your device. The Operator never receives them
- For ads, purchases and troubleshooting, the information in section 3 is sent to Google. Your work records are not sent

## 2. Information stored on your device

| Type | Details |
|---|---|
| Work records | Times of clocking in, breaks, stepping away and clocking out, and the time zone at the time; duration-only records; notes |
| Tags and tasks | Name, client name, color, rate, currency, base hours, period, notes |
| Templates and settings | Work templates, and settings such as rounding, closing date, notifications and display |
| Lock PIN | Stored in a form that cannot be reversed (a hash), in the device's secure storage (protected by the Android Keystore) |
| Purchase status | Whether you have bought ad removal (as confirmed with Google Play) |

## 3. Information sent outside your device

| Recipient | Information sent | Purpose |
|---|---|---|
| Google LLC (Google AdMob, USA) | Advertising ID, IP address, device information such as device type and OS version, ad impression and tap information, ad consent status | To show ads and measure their effectiveness |
| Google LLC (Google Play, USA) | Information about the ad removal purchase | To process purchases and restore them. Payment information is handled by Google Play; neither the App nor the Operator receives it |
| Google LLC (Firebase Crashlytics, USA) | Records of crashes and failed operations: error type and location, device type, OS and app version, date and time, a log of recent actions (only the type of screen and operation and their result), and an identifier Crashlytics uses to distinguish devices | To investigate and fix problems. Work records, notes, tag names and times are not included |
| Google LLC (Google Play In-App Review, USA) | Information needed to show the rating screen | To ask for a rating. The App and the Operator cannot see your rating |

- After you buy ad removal, ads are no longer shown. However, when the App starts, communication to check ad consent and prepare the ad system may still take place
- For users in the European Economic Area (EEA), the UK and Switzerland, the App asks for consent to the use of information for ads when it is first started. You can change your consent at any time with "Change ad consent" in the App's settings
- You can reset or delete your advertising ID in the device settings (Google's "Ads" settings)
- For how each service handles information, see [Google's Privacy Policy](https://policies.google.com/privacy) and [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites)

## 4. Information you choose to share

The following information is passed only when you perform the action, and only to the destination you choose (an email app, a file location, etc.).

- CSV export and backup export (backups can be encrypted with a password)
- The email opened from "Feedback and bug reports" in the App's settings: in addition to what you write, it includes the app name and version, the device's OS version and the display language. Work records are not included

In addition, if Android backup is turned on in your device settings, the App's data (including work records) is saved by Android to the Google Drive of your Google account. The Operator cannot see this data.

## 5. Permissions

| Permission | Purpose |
|---|---|
| Internet | Showing ads, verifying purchases, sending crash records |
| Notifications | Showing your current status while working and reminding you when you forget to clock in or out (only when turned on in the settings) |
| Alarms and reminders | To show reminders exactly at the set time |
| Run at startup | To keep reminders working after the device restarts |
| Biometrics | To unlock the App with fingerprint or face (only when turned on in the settings) |

The App does not use location, contacts, the camera or the microphone.

## 6. Retention and deletion

- Information on your device is deleted with "Delete all data" in the App's settings or by uninstalling the App. The Android backup in Google Drive may keep the data from before deletion until it is next overwritten
- Your ad removal purchase remains on Google Play
- Information sent to external services is kept for the period set by each service
- Inquiry emails are kept for as long as needed to respond

## 7. Handling of inquiry emails

The email address and content of your inquiry are used only to respond to it. Receiving and forwarding emails is entrusted to Cloudflare, Inc. (USA), and sending replies to Resend, Inc. (USA).

## 8. Provision to third parties

Except as required by law, the Operator does not provide information it receives (inquiries) to third parties without your consent. The information in section 3 is received directly by the Google services built into the App.

## 9. Your rights

You can ask the Operator to disclose, correct, delete or stop using information it holds about you (inquiries). Please contact us at the address below. We will respond after confirming your identity. For information sent to Google services, see the methods in Google's Privacy Policy.

If you are in the European Economic Area (EEA) or the UK, under the General Data Protection Regulation (GDPR) you also have the right to data portability, to object to processing and to withdraw consent, and the right to lodge a complaint with the supervisory authority in your country. The legal bases for processing are your consent for the use of information for ads, the Operator's legitimate interest in providing the App stably for troubleshooting, and the performance of a contract with you for purchases.

## 10. Children

The App is not directed at children under 13.

## 11. Revisions to this policy

If the information handled by the App or how it is used changes, we will revise this policy and announce it on this page.

## 12. Contact

Operator: MeowScope ([About the operator](/en/about/))

[support@meowscope.dev](mailto:support@meowscope.dev) (please start the subject with "[QuickWorkLog]")

Established: December 7, 2026
