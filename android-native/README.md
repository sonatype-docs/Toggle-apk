# Quick Toggles — Android Studio source

This is the standalone Android app project for a home-screen widget and the
Quick Toggles control screen. It is separate from the Expo preview in
`artifacts/mobile`.

## What it does

- The home-screen widget has a hotspot shortcut that opens Android's hotspot
  settings and an Android Auto shortcut that opens Android Auto when installed.
- The app screen provides the same shortcuts and explains where to find
  **Start head unit server** in Android Auto's developer settings.
- Android owns both switches. This standard app does not read their current
  state or switch them silently.

## Build on your computer

1. Install Android Studio and a JDK 17.
2. In Android Studio's SDK Manager, install Android SDK Platform 37 and the
   latest Android SDK Build-Tools 37.x.
3. Open this `android-native` folder as a project and let Gradle sync.
4. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
5. Android Studio writes the debug APK to
   `app/build/outputs/apk/debug/app-debug.apk`.

To install it, transfer that APK to the Galaxy S24 Ultra, allow installation
from that source if Android asks, and install it. To add the widget, long-press
the home screen, open **Widgets**, find **Quick Toggles**, and place it.

The project targets Android 17 (API 37) and supports Android 8.0 (API 26) and
newer. Android 17 SDK packages may require a recent Android Studio version.

## Device-control limits

The hotspot button opens **Hotspot and tethering** settings; Android requires
you to confirm the change there. The Android Auto button opens the Android Auto
app; use **⋮ > Developer settings > Start/Stop head unit server** to switch
that setting. A regular app cannot directly control these protected system
settings on a stock Galaxy device.

No APK is included in this source project. This workspace does not have the JDK,
Android SDK, or Gradle installed, so the APK must be built in Android Studio.
