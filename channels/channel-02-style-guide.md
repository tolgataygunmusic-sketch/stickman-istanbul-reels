# Channel 02 — Istanbul Street Stories Style Guide

status: "TEST SAHNESI TAMAMLANDI"
name: "Istanbul Street Stories"
concept: "Beyaz başlı, kulaklıklı stickman karakterin detaylı İstanbul sahnelerinde yaşadığı kısa ve komik olaylar."
default_duration_seconds: 30
format: "1080x1920, 30 FPS, MP4"
narration: "İngilizce erkek ses; her videoda tonuna uygun built-in speech voice"
metadata_language: "İngilizce"

## Character identity

- White circular head with black outline
- Black headphones with band and ear cups
- Black stickman body with a thin light outline for contrast
- Independent eyes, eyebrows, mouth, arms, legs and feet
- Reusable poses: walk, run, phone, wave, catch simit, board tram

## Environment system

- Detailed original SVG vector illustrations
- Tram street with tracks, colorful buildings, cafe and shop awnings
- Street lamps with warm glow
- Simit cart and vendor child
- Additional scenes: stairs, ferry terminal, basement shelter
- Separate background, midground, ground, characters and foreground layers

## Animation and camera

- Frame-based deterministic animation
- Walking and running cycles with synchronized footsteps
- Phone and object interaction poses
- Smooth push-ins and character tracking
- Controlled shake only for impacts
- English captions in local Poppins SemiBold, maximum two lines

## Reusable source files

- `src/components/IstanbulCharacter.tsx`
- `src/components/IstanbulEnvironment.tsx`
- `src/components/IstanbulSubtitles.tsx`
- `src/animation/istanbulGestures.ts`
- `src/animation/istanbulCamera.ts`
- `src/config/istanbulTimeline.ts`
- `src/IstanbulTest.tsx`

## Reference scenes

- Tram street with phone and simit vendor
- Stairs with running crowd
- Ferry terminal with child assistance
- Basement shelter with radio
