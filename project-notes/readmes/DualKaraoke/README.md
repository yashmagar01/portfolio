# DualKaraoke

Single-device karaoke with word-synced lyrics for Android.

## What this is now

One phone plays a **karaoke (instrumental-forward) mix** over the speaker — heard by the singer and the whole room. The singer follows a **Spotify-style word-by-word lyrics display** on screen. That is the core differentiation: same audio for everyone, visual word-guidance for the singer.

The old "singer gets headphones, audience gets speaker" dual-output model has been superseded. `DualOutputManager` is preserved in the repo as inert code but is not used in the active playback path.

## Architecture

```
YouTube URL
    ↓
YoutubeSongPreparer
    ├── Download .m4a  (youtubedl-android)
    └── SherpaOnnxStemSeparator  → karaoke_stems.wav  (L=instrumental, R=vocals)

DualKaraokeViewModel  (background, after player is already usable)
    ├── LrcLibFetcher  → plain lyrics text (lrclib.net, free, no API key)
    └── WordAligner  → Whisper-tiny ASR on vocal stem → lyrics.json

ExoPlayer (single instance)
    → KaraokeAudioProcessor  (KARAOKE_ONLY: music=1.0, vocals=0.0)
    → Phone speaker

ViewModel.lyricsState: StateFlow<LyricsPlaybackState>
    → Updated every 250ms  →  UI branch lyric screen
```

## Current state

**Working now:**

- Single-device Compose app launches directly into the player.
- Media3 ExoPlayer karaoke playback, seek, skip, progress, EQ sliders, room mix sliders.
- `KaraokeAudioProcessor` in `KARAOKE_ONLY` mode (instrumental up, no vocal bleed).
- Room stores songs, prepared audio paths, lyrics cache paths, EQ and mix settings.
- `LrcLibFetcher` fetches plain/synced lyrics from lrclib.net (no API key, no dependency).
- `WordAligner` pipeline ready — requires sherpa-onnx AAR to run inference (see Setup).
- `LyricsPlaybackState` StateFlow exposed from ViewModel for the UI branch to consume.

**Requires the AAR to activate:**

- `SherpaOnnxStemSeparator` — on-device 2-stem separation (Spleeter ONNX via sherpa-onnx)
- `WordAligner` — Whisper-tiny word-timestamp ASR on the vocal stem

## Setup: sherpa-onnx AAR (required before building)

The sherpa-onnx library is distributed as a GitHub Releases binary, not via Maven Central or JitPack.

```powershell
# 1. Download the release archive
#    https://github.com/k2-fsa/sherpa-onnx/releases/tag/v1.13.6
#    File: sherpa-onnx-v1.13.6-android.tar.bz2

# 2. Extract and copy the AAR
tar -xjf sherpa-onnx-v1.13.6-android.tar.bz2
copy sherpa-onnx-android.aar app\libs\

# 3. Build as normal — the dependency is declared in app/build.gradle.kts
```

The two ONNX model files (~10 MB Spleeter + ~40 MB Whisper-tiny) are **downloaded at first use** to `context.filesDir/models/`, not bundled in the APK.

## Build

```powershell
java "-Dorg.gradle.appname=gradle" -classpath "$env:USERPROFILE\.gradle\wrapper\dists\gradle-9.3.1-bin\<hash>\gradle-9.3.1\lib\gradle-launcher-9.3.1.jar" org.gradle.launcher.GradleMain :app:assembleDebug
```

Verified task: `:app:assembleDebug`

## YouTube import caveat

The app uses a `yt-dlp`-style Android wrapper for local development imports. Downloading audio from YouTube violates YouTube's Terms of Service for most distributed-product uses and must be resolved before any Play Store or public release.

## Dual audio routing (historical)

The previous branch attempted to route two different mixes to speaker + headphones simultaneously via `ExoPlayer.setPreferredAudioDevice`. Research confirmed that Android does not support routing different live media streams to two hardware sinks from a third-party app (`setPreferredAudioDevice` is a hint the OS/OEM HAL is free to ignore). This approach has been abandoned in favour of the single-mix + word-synced-lyrics model. `DualOutputManager.kt` is kept as reference/dead code.

## Docs

- [docs/MVP_SINGER_AUDIENCE.md](docs/MVP_SINGER_AUDIENCE.md) — scope, routing findings, separation choice.
- [docs/SEPARATION_PIPELINE.md](docs/SEPARATION_PIPELINE.md) — full runtime pipeline and offline fixture workflow.
- [docs/IDEA.md](docs/IDEA.md) — product vision and architecture principles.
