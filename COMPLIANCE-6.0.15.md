# ASPLAYER Mobile 6.0.15 (6018) — release candidate
Base: caf275cfcc51e35695b1dca5d0188572b412cfe8
- Preserve package, account storage, API 21–36, VLC/Media3 versions, direct HTTP and HTTPS.
- HTTP credential caching disabled on the native provider JSON bridge; raw exception text no longer returned to the WebView.
- Existing encrypted SessionVault unchanged. HTTP is NOT encrypted in transit; only TLS or a tunnel ending on a trusted server-side endpoint can protect that path. Do not claim that all data is encrypted in transit.
- VLC prewarm delay 650 ms on non-low-RAM devices with memory class >=256 MB; 1200 ms otherwise. Idle engine released on memory pressure or after 45 s in background; queued/active playback excluded. Buffers and fallback remain unchanged.
- R8 and resource shrinking enabled with conservative VLC/JNI and JS bridge rules. Coverage and release runtime unverified.
- Before publishing: build release, validate 16 KiB using tests/validate-play-bundle.py, measure DEX/RAM/start-to-video, test saved sessions, HTTP and HTTPS, playback tracks and fallback. No app signing or store publication performed. Version code must be checked against Play Console.
