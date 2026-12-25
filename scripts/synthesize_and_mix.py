#!/usr/bin/env python3
"""Create original local SFX/ambience and mix the 30-second soundtrack."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.ndimage import gaussian_filter1d
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parents[1]
SR = 48_000
DURATION = 30.0
N = int(SR * DURATION)
RNG = np.random.default_rng(20261225)

timeline = json.loads((ROOT / "audio-timeline.json").read_text())
segments = timeline["segments"]
events = timeline["events"]


def lowpass(data: np.ndarray, cutoff: float) -> np.ndarray:
    sos = butter(4, cutoff, fs=SR, btype="low", output="sos")
    return sosfilt(sos, data)


def bandpass(data: np.ndarray, low: float, high: float) -> np.ndarray:
    sos = butter(4, [low, high], fs=SR, btype="band", output="sos")
    return sosfilt(sos, data)


def fade_envelope(n: int, attack: float = 0.01, release: float = 0.08) -> np.ndarray:
    env = np.ones(n, dtype=np.float64)
    a = min(n, int(attack * SR))
    r = min(n, int(release * SR))
    if a:
        env[:a] = np.linspace(0, 1, a)
    if r:
        env[-r:] *= np.linspace(1, 0, r)
    return env


def footstep(variant: int = 0) -> np.ndarray:
    n = int(0.24 * SR)
    t = np.arange(n) / SR
    noise = lowpass(RNG.normal(0, 1, n), 900)
    thump = np.sin(2 * np.pi * (72 + variant * 9) * t) * np.exp(-t * 27)
    contact = noise * np.exp(-t * 42) * 0.45
    return (thump * 0.75 + contact) * fade_envelope(n, 0.002, 0.12)


def knock() -> np.ndarray:
    n = int(0.38 * SR)
    t = np.arange(n) / SR
    noise = RNG.normal(0, 1, n) * np.exp(-t * 65) * 0.25
    body = np.sin(2 * np.pi * 165 * t) * np.exp(-t * 19)
    low = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 13) * 0.55
    return (body + low + noise) * fade_envelope(n, 0.001, 0.16)


def breath() -> np.ndarray:
    n = int(1.45 * SR)
    t = np.arange(n) / SR
    noise = bandpass(RNG.normal(0, 1, n), 280, 1700)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    modulation = 0.75 + 0.25 * np.sin(2 * np.pi * 2.2 * t)
    return noise * env * modulation * 0.55


def door_creak() -> np.ndarray:
    n = int(2.1 * SR)
    t = np.arange(n) / SR
    frequency = 155 + 65 * np.sin(2 * np.pi * 1.4 * t) + 35 * t
    phase = np.cumsum(2 * np.pi * frequency / SR)
    tone = np.sin(phase) * 0.42 + np.sin(phase * 2.03) * 0.12
    noise = bandpass(RNG.normal(0, 1, n), 500, 2600) * 0.16
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.4
    return (tone + noise) * env


def whoosh() -> np.ndarray:
    n = int(0.7 * SR)
    noise = bandpass(RNG.normal(0, 1, n), 180, 3800)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return noise * env * 0.45


def cloth() -> np.ndarray:
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    noise = bandpass(RNG.normal(0, 1, n), 700, 5200)
    return noise * np.exp(-t * 18) * 0.35


def wind_ambience() -> np.ndarray:
    t = np.arange(N) / SR
    channels = []
    for channel in range(2):
        noise = lowpass(RNG.normal(0, 1, N), 520)
        modulation = 0.55 + 0.45 * np.sin(2 * np.pi * (0.035 + channel * 0.007) * t + channel)
        channels.append(noise * modulation)
    data = np.stack(channels, axis=1)
    data *= fade_envelope(N, 1.5, 2.0)[:, None]
    return data / max(1e-9, np.max(np.abs(data))) * 0.5


def tension_drone() -> np.ndarray:
    t = np.arange(N) / SR
    left = (
        np.sin(2 * np.pi * 55 * t)
        + 0.45 * np.sin(2 * np.pi * 82.5 * t)
        + 0.2 * np.sin(2 * np.pi * 110 * t)
    )
    right = (
        np.sin(2 * np.pi * 55 * t + 0.08)
        + 0.45 * np.sin(2 * np.pi * 82.5 * t + 0.12)
        + 0.2 * np.sin(2 * np.pi * 110 * t + 0.18)
    )
    build = 0.25 + 0.75 * np.clip((t - 8) / 20, 0, 1)
    env = fade_envelope(N, 2.0, 2.0) * build
    return np.stack([left * env, right * env], axis=1) * 0.18


def decode_voice(path: Path) -> np.ndarray:
    raw = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", str(path),
        "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1",
    ])
    return np.frombuffer(raw, dtype="<f4").astype(np.float64)


def add(mix: np.ndarray, data: np.ndarray, start_seconds: float, gain: float = 1.0, pan: float = 0.0) -> None:
    start = int(round(start_seconds * SR))
    if start >= N:
        return
    if data.ndim == 1:
        left_gain = 1.0 - max(0.0, pan)
        right_gain = 1.0 + min(0.0, pan)
        data = np.stack([data * left_gain, data * right_gain], axis=1)
    length = min(len(data), N - start)
    if length > 0:
        mix[start:start + length] += data[:length] * gain


voice = np.zeros((N, 2), dtype=np.float64)
for segment in segments:
    add(voice, decode_voice(ROOT / segment["file"]), segment["startSeconds"], gain=1.0)

sfx = np.zeros((N, 2), dtype=np.float64)
for index, frame in enumerate(events["footstepFrames"]):
    add(sfx, footstep(index % 2), frame / timeline["fps"], gain=0.24, pan=-0.18 if index % 2 else 0.18)

segment2 = segments[1]
add(sfx, breath(), segment2["startSeconds"] + 0.45, gain=0.22, pan=0.35)
add(sfx, whoosh(), segments[3]["startSeconds"], gain=0.10, pan=-0.25)

for index, frame in enumerate(events["knockFrames"]):
    add(sfx, knock(), frame / timeline["fps"], gain=0.52, pan=0.32 if index == 0 else 0.38)

add(sfx, footstep(1), events["attemptedFootstepFrame"] / timeline["fps"], gain=0.27, pan=0.1)
add(sfx, cloth(), 580 / timeline["fps"], gain=0.18, pan=-0.1)
add(sfx, whoosh(), events["doorOpenStartFrame"] / timeline["fps"], gain=0.10, pan=0.25)
add(sfx, door_creak(), events["doorCreakFrame"] / timeline["fps"], gain=0.34, pan=0.38)

ambience = wind_ambience() * 0.16 + tension_drone() * 0.12
voice_activity = np.max(np.abs(voice), axis=1)
voice_activity = gaussian_filter1d(voice_activity, sigma=int(0.055 * SR))
voice_activity = np.clip(voice_activity * 7.0, 0, 1)
ducking = 1.0 - 0.58 * voice_activity
ambience *= ducking[:, None]

mix = voice + sfx + ambience
fade_samples = int(0.45 * SR)
mix[-fade_samples:] *= np.linspace(1, 0, fade_samples)[:, None]
peak = float(np.max(np.abs(mix)))
if peak > 0:
    mix *= 0.88 / peak

sfx_dir = ROOT / "public/audio/sfx"
sfx_dir.mkdir(parents=True, exist_ok=True)
for name, data in {
    "footstep-a.wav": footstep(0),
    "footstep-b.wav": footstep(1),
    "knock.wav": knock(),
    "breath.wav": breath(),
    "door-creak.wav": door_creak(),
    "whoosh.wav": whoosh(),
    "cloth.wav": cloth(),
}.items():
    wavfile.write(sfx_dir / name, SR, (np.clip(data, -1, 1) * 32767).astype(np.int16))

raw_path = ROOT / "out/raw-mix.wav"
final_path = ROOT / "public/audio/final-mix.wav"
wavfile.write(raw_path, SR, (np.clip(mix, -1, 1) * 32767).astype(np.int16))
subprocess.run([
    "ffmpeg", "-y", "-v", "error", "-i", str(raw_path),
    "-af", "loudnorm=I=-16:TP=-1:LRA=11",
    "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(final_path),
], check=True)

print(f"Soundtrack written: {final_path}")
print(f"Voice peak before loudness normalization: {np.max(np.abs(voice)):.3f}")
print(f"Mix peak before loudness normalization: {peak:.3f}")
