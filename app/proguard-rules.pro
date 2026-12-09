# Keep JNI and reflection-dependent LibVLC APIs for this first optimized release.
# Narrow these rules only after testing the native library and all track-selection paths.
-keep class org.videolan.libvlc.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes RuntimeVisibleAnnotations,AnnotationDefault
