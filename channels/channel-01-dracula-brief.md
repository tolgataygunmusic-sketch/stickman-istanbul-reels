# Channel 01 — Dracula Video Brief

channel: "Gelişmiş Stickman Animasyon"
video_id: "channel-01-dracula-01"
status: "TAMAMLANDI — MP4 RENDER EDİLDİ VE DOĞRULANDI"
voice_provider: "Bu sohbetin yerleşik konuşma sentezi; ElevenLabs kullanılmayacak"
selected_voice_id: "voice-01"
selected_hook: "The door was locked. He wasn’t."
source_inspiration: "Bram Stoker — Dracula"
copyright_note: "Özgün senaryo; romandan metin kopyalanmayacak."
duration_seconds: 30
fps: 30
total_frames: 900
resolution: "1080x1920"
output: "out/final-reel.mp4"
metadata_language: "English"
narration_language: "English"

## English metadata

title: "The Door Was Locked. He Wasn’t."

description: "An original stickman-animation scene inspired by Bram Stoker’s Dracula. A locked door, a silent room, and a threat that refuses to stay outside."

pinned_comment: "Which classic should we animate next: Frankenstein or The Great Gatsby? Comment ‘F’ or ‘G’."

## English narration

"The door was locked. The room was silent. Then, from the other side, a slow breath. No footsteps. No warning. Just a shadow moving under the door. A knock came once. Then twice. He tried to run, but his fear kept him frozen. And when the door finally opened, he realized the thing outside already knew his name."

## Narration segments for subtitles

1. The door was locked. The room was silent.
2. Then, from the other side, a slow breath.
3. No footsteps. No warning.
4. Just a shadow moving under the door.
5. A knock came once. Then twice.
6. He tried to run, but his fear kept him frozen.
7. And when the door finally opened,
8. he realized the thing outside already knew his name.

Subtitle timing will be generated from the voice-over alignment data, not distributed evenly.

## Scene and animation plan

### 0–120 frames (0–4 seconds)
- Victorian room establishing shot.
- Main stickman enters and stops at the locked door.
- Slow cinematic push-in.
- Sound: soft wind, synchronized footsteps, room ambience.

### 120–240 frames (4–8 seconds)
- Close focus on the door.
- A slow breath from the other side.
- A shadow moves under the door.
- Sound: subtle breath and low tension ambience.

### 240–450 frames (8–15 seconds)
- Protagonist notices the shadow and reacts.
- No footsteps; the protagonist becomes alert.
- Restrained camera drift and expressive facial animation.
- Sound: cloth movement and quiet tension.

### 450–630 frames (15–21 seconds)
- One knock, then two knocks.
- Protagonist recoils, tries to run, then freezes in fear.
- Very short controlled camera shake on each knock.
- Sound: knock Foley and a synchronized attempted footstep.

### 630–810 frames (21–27 seconds)
- The door opens and reveals a tall silhouette.
- Protagonist remains frozen; wide eyes and raised eyebrows.
- Smooth camera push-in without aggressive zoom.
- Sound: door creak and low cinematic drone.

### 810–900 frames (27–30 seconds)
- Final reaction shot.
- Gentle fade-out.
- Sound: ambience fades smoothly.

## Character and visual direction

- Reusable SVG stickman rig with consistent proportions and line thickness.
- Independent eyes, eyebrows, mouth, arms, legs and feet.
- Victorian room built from separate SVG layers for depth and parallax.
- English captions in a modern Turkish-supporting sans-serif font; final font will be selected locally.
- Voice-over, music, ambience and Foley will be mixed separately with dialogue ducking.

## Production dependencies

- ElevenLabs will not be used and no API key is required.
- The English voice-over will be generated with this conversation's built-in speech synthesis.
- Two voice candidates will be auditioned; the selected voice_id will be used consistently.
- Final render, ffprobe validation and representative frame inspection are required before delivery.
