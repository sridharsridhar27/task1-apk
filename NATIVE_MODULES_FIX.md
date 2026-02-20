# React Native - Native Module Issues - Quick Fix Guide

## Problem
You're getting errors like:
- `View config not found for component 'BVLinearGradient'`
- `View config not found for component 'RNCMaskedView'`

## Root Cause
Native modules (like react-native-linear-gradient, @react-native-masked-view/masked-view) are not properly linked in the Android build.

## Solution

### Option 1: Quick Fix (Use the provided script)

```powershell
# Run the fix script
.\fix-native-modules.ps1

# Then start Metro bundler
npx react-native start --reset-cache

# In another terminal, rebuild the app
npx react-native run-android
```

### Option 2: Manual Fix

1. **Clean Android Build**
```powershell
cd android
.\gradlew clean
cd ..
```

2. **Clear Caches**
```powershell
# Clear Metro cache
Remove-Item -Recurse -Force $env:TEMP\metro-*
Remove-Item -Recurse -Force $env:TEMP\haste-map-*

# Clear React Native CLI cache
Remove-Item -Recurse -Force android\app\build\generated\rncli
```

3. **Rebuild**
```powershell
# Start Metro with cache reset (in one terminal)
npx react-native start --reset-cache

# In another terminal, run Android
npx react-native run-android
```

## Required Dependencies

Make sure these are installed:
```json
{
  "react-native-linear-gradient": "^2.8.3",
  "@react-native-masked-view/masked-view": "^0.3.2",
  "react-native-safe-area-context": "^5.6.2",
  "react-native-screens": "^4.23.0"
}
```

If any are missing, install them:
```powershell
npm install react-native-linear-gradient @react-native-masked-view/masked-view
```

## Why This Happens

1. **react-native-skeleton-placeholder** depends on:
   - `react-native-linear-gradient` (for gradient effects)
   - `@react-native-masked-view/masked-view` (for masking)

2. **@react-navigation** depends on:
   - `react-native-screens`
   - `react-native-safe-area-context`

3. When you install these packages, their native code needs to be compiled into the Android app. This happens during the build process.

4. If you install a new native module after the app was already built, you MUST:
   - Clean the build
   - Clear caches
   - Rebuild the app

## Prevention

Always rebuild after installing packages with native code:
```powershell
npm install <package-with-native-code>
cd android && .\gradlew clean && cd ..
npx react-native run-android
```

## Still Having Issues?

Try a complete clean:
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

# Clean Android
cd android
.\gradlew clean
cd ..

# Rebuild
npx react-native start --reset-cache
# In another terminal:
npx react-native run-android
```

