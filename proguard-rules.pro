# CPD Direct — extra rules merged into android/app/proguard-rules.pro (R8) via expo-build-properties.
# Do not log stack traces in release: rely on R8 + defaults from React Native / Expo prebuild.

# React Native & Hermes (native bridge)
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.facebook.react.internal.turbomodule.core.** { *; }
-dontwarn com.facebook.react.**

# Reanimated 4 / worklets
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.worklets.** { *; }
-keep class com.swmansion.gesturehandler.** { *; }

# Expo modules (release minify)
-keep class expo.modules.** { *; }
