# Reminder

<p align="center">
  <img src="app_icon.png" width="120" alt="Reminder app icon">
</p>

Task and exam reminder app for Android. Single `index.html` wrapped in a WebView, `localStorage`, pure black OLED theme.

## Features

- Add reminders: subject name + type (Task / Exam / Practical) + date + optional notes
- Filter tabs: All, Task, Exam, Practical
- Automatic status badges: `Overdue`, `Today`, `Tomorrow`, `N days left`
- Stored in `localStorage`

## Run

Install the debug APK:

`app/build/outputs/apk/debug/app-debug.apk`

## Build

Requires Android SDK and JDK (Android Studio JBR works). Set `JAVA_HOME` and run:

```
gradle :app:assembleDebug
```

Set `sdk.dir` in `local.properties` with forward slashes:

```
sdk.dir=C:/Users/YOURNAME/AppData/Local/Android/Sdk
```

## Web

Open `index.html` in a browser to use it without the APK.
