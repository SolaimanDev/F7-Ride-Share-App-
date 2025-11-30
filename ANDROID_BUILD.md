# Building Android APK

## Prerequisites
1. **Java Development Kit (JDK)** - Version 17 or higher
2. **Android Studio** - Latest version
3. **Android SDK** - Installed via Android Studio

## Steps to Generate APK

### Option 1: Using Android Studio (Recommended)

1. **Open the Android project**:
   ```bash
   npx cap open android
   ```

2. **In Android Studio**:
   - Wait for Gradle sync to complete
   - Go to `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
   - Once complete, click "locate" to find the APK
   - APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Option 2: Using Command Line

1. **Build the web app**:
   ```bash
   npm run build
   ```

2. **Sync with Capacitor**:
   ```bash
   npx cap sync android
   ```

3. **Build APK** (requires Android SDK):
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   
4. **Find APK at**: `android/app/build/outputs/apk/debug/app-debug.apk`

### Option 3: Release APK (Signed)

For production release:
```bash
cd android
./gradlew assembleRelease
```

## Installing on Phone

1. **Enable USB Debugging** on your Android phone
2. **Connect phone** to computer
3. **Install via ADB**:
   ```bash
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

Or simply **transfer the APK** to your phone and install it manually.

## Important Notes

- Debug APKs are **not optimized** and larger in size
- For production, create a **signed release APK**
- You may need to enable "Install from Unknown Sources" on your phone
