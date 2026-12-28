# Mobile apps

## Building

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Native app | Built specifically for iOS or Android | "a real app" | Build a native iOS app in SwiftUI.
Cross-platform | One codebase for both | "iPhone and Android together" | Build it cross-platform with React Native and Expo.
Hybrid app | Web app inside a native shell | "turn my site into an app" | Wrap this site as a hybrid app with Capacitor.
Simulator / emulator | Phone running on a computer | "test without a phone" | Give me the steps to run this in the simulator.
Bundle ID | Unique identifier of an app | "app name ID" | Set the bundle ID to com.example.notes.
Minimum OS version | Oldest system supported | "old phones" | What do we lose with a minimum of iOS 17?

## Interface

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Tab bar | Bottom row of main sections | "buttons at the bottom" | Use a tab bar with four sections.
Bottom sheet | Panel rising from the bottom | "slides up from below" | Show the filters in a bottom sheet at half height.
Navigation stack | Screens pushed over each other | "go back a page" | Use a navigation stack and preserve scroll position.
Swipe action | Buttons revealed by swiping a row | "swipe to delete" | Add a swipe action to archive.
Pull to refresh | Dragging down reloads | "pull down to update" | Add pull to refresh to the feed.
Haptic feedback | Small vibration on action | "little buzz" | Add light haptic feedback on toggle.
Safe area | Region clear of notch and home bar | "hidden under the notch" | Respect the safe area on all screens.
Touch target | Tappable size of a control | "hard to press" | Make every touch target at least 44 by 44 points.
Splash screen | First screen while launching | "logo at the start" | Add a splash screen that matches the first view.
Home screen widget | Mini view outside the app | "show it on the home screen" | Add a home screen widget with today's tasks.

## Capabilities

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Push notification | Message sent to the device | "send alerts" | Add push notifications and ask permission after the first task.
Local notification | Reminder scheduled on the device | "remind me at 8" | Schedule a local notification daily at 8.
App permissions | User grants for camera and so on | "allow camera" | Request camera permission only when it's needed, with a reason.
Offline-first | Works without internet, syncs later | "no signal" | Make it offline-first with sync and conflict handling.
Universal link / App Link | Web link that opens the app | "open in the app" | Set up universal links for shared items.
Biometric authentication | Face or fingerprint unlock | "Face ID" | Protect the app with biometric authentication.
Geofencing | Trigger on entering an area | "when I get home" | Use geofencing to remind me near the shop.
In-app purchase | Buying through the app store | "unlock premium" | Add in-app purchases with restore.
Background sync | Updating while not open | "update by itself" | Add background sync within OS limits.

## Releasing

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
TestFlight | Apple's beta testing service | "let friends try it" | Walk me through a TestFlight release.
App review | Store check before release | "Apple rejected me" | Check this app against common App Review rejection reasons.
ASO | App store optimization, being found in store search | "nobody finds my app" | Write ASO title, subtitle and keywords.
Code signing | Proof of who built the app | "signing error" | Explain and fix this code signing error.
OTA update | Update delivered without the store | "update without review" | Set up OTA updates for JavaScript-only changes.
Crash reporting | Automatic record of crashes | "it closes by itself" | Add crash reporting with readable stack traces.
