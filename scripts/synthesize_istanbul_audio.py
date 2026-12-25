#!/usr/bin/env python3
"""Original Istanbul test-scene sound design and 30-second mix."""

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
timeline = json.loads((ROOT / "istanbul-audio-timeline.json").read_text())
segments = timeline["segments"]
events = timeline["events"]


def lowpass(data: np.ndarray, cutoff: float) -> np.ndarray:
    return sosfilt(butter(4, cutoff, fs=SR, btype="low", output="sos"), data)


def bandpass(data: np.ndarray, low: float, high: float) -> np.ndarray:
    return sosfilt(butter(4, [low, high], fs=SR, btype="band", output="sos"), data)


def fade_envelope(n: int, attack: float = 0.01, release: float = 0.08) -> np.ndarray:
    env = np.ones(n)
    a = min(n, int(attack * SR))
    r = min(n, int(release * SR))
    if a:
        env[:a] = np.linspace(0, 1, a)
    if r:
        env[-r:] *= np.linspace(1, 0, r)
    return env


def footstep(variant: int = 0) -> np.ndarray:
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    noise = lowpass(RNG.normal(0, 1, n), 1000)
    thump = np.sin(2 * np.pi * (78 + variant * 8) * t) * np.exp(-t * 28)
    contact = noise * np.exp(-t * 45) * 0.4
    return (thump * 0.7 + contact) * fade_envelope(n, 0.002, 0.1)


def tram_bell() -> np.ndarray:
    n = int(1.25 * SR)
    t = np.arange(n) / SR
    data = (
        np.sin(2 * np.pi * 880 * t) * np.exp(-t * 5)
        + 0.55 * np.sin(2 * np.pi * 1320 * t) * np.exp(-t * 6)
        + 0.25 * np.sin(2 * np.pi * 1760 * t) * np.exp(-t * 8)
    )
    return data * fade_envelope(n, 0.003, 0.5) * 0.45


def phone_ring() -> np.ndarray:
    n = int(0.65 * SR)
    t = np.arange(n) / SR
    gate = (np.sin(2 * np.pi * 4 * t) > 0).astype(float)
    tone = np.sin(2 * np.pi * 1250 * t) * gate
    return tone * fade_envelope(n, 0.01, 0.08) * 0.25


def whoosh() -> np.ndarray:
    n = int(0.65 * SR)
    noise = bandpass(RNG.normal(0, 1, n), 250, 4200)
    return noise * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * 0.45


def tram_brake() -> np.ndarray:
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    frequency = 420 - 180 * t
    phase = np.cumsum(2 * np.pi * frequency / SR)
    tone = np.sin(phase) * 0.25
    noise = bandpass(RNG.normal(0, 1, n), 500, 2800) * 0.18
    return (tone + noise) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.3


def clap() -> np.ndarray:
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    noise = bandpass(RNG.normal(0, 1, n), 900, 5200)
    return noise * np.exp(-t * 35) * 0.5


def crowd_cheer() -> np.ndarray:
    n = int(2.4 * SR)
    data = np.zeros(n)
    for start in np.linspace(0, 1.8, 18):
        index = int(start * SR)
        length = min(len(clap()), n - index)
        data[index:index + length] += clap()[:length] * RNG.uniform(0.4, 1.0)
    swell = bandpass(RNG.normal(0, 1, n), 300, 2400)
    data += swell * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * 0.12
    return data


def street_ambience() -> np.ndarray:
    t = np.arange(N) / SR
    channels = []
    for channel in range(2):
        noise = lowpass(RNG.normal(0, 1, N), 650)
        modulation = 0.65 + 0.35 * np.sin(2 * np.pi * (0.04 + channel * 0.01) * t + channel)
        channels.append(noise * modulation)
    data = np.stack(channels, axis=1)
    data *= fade_envelope(N, 1.0, 1.5)[:, None]
    return data / max(1e-9, np.max(np.abs(data))) * 0.5


def music_pulse() -> np.ndarray:
    data = np.zeros((N, 2))
    for start in np.arange(0, DURATION, 0.5):
        n = int(0.22 * SR)
        t = np.arange(n) / SR
        pulse = np.sin(2 * np.pi * 105 * t) * np.exp(-t * 22) * 0.18
        index = int(start * SR)
        length = min(n, N - index)
        data[index:index + length, 0] += pulse[:length]
        data[index:index + length, 1] += pulse[:length] * 0.92
    data *= fade_envelope(N, 1.0, 1.5)[:, None]
    return data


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
        data = np.stack([data * (1 - max(0, pan)), data * (1 + min(0, pan))], axis=1)
    length = min(len(data), N - start)
    if length > 0:
        mix[start:start + length] += data[:length] * gain


voice = np.zeros((N, 2))
for segment in segments:
    add(voice, decode_voice(ROOT / segment["file"]), segment["startSeconds"])

sfx = np.zeros((N, 2))
for index, frame in enumerate(events["walkingFootstepFrames"]):
    add(sfx, footstep(index % 2), frame / timeline["fps"], gain=0.18, pan=-0.15 if index % 2 else 0.15)
for index, frame in enumerate(events["runningFootstepFrames"]):
    add(sfx, footstep(index % 2), frame / timeline["fps"], gain=0.20, pan=-0.2 if index % 2 else 0.2)
add(sfx, phone_ring(), events["phoneRingFrame"] / timeline["fps"], gain=0.18, pan=-0.25)
add(sfx, whoosh(), events["simitThrowFrame"] / timeline["fps"], gain=0.20, pan=0.25)
add(sfx, clap(), events["simitCatchFrame"] / timeline["fps"], gain=0.16, pan=0.1)
add(sfx, tram_brake(), events["tramStopFrame"] / timeline["fps"], gain=0.28, pan=0.35)
for frame in events["tramBellFrames"]:
    add(sfx, tram_bell(), frame / timeline["fps"], gain=0.25, pan=0.4)
add(sfx, crowd_cheer(), events["crowdCheerFrame"] / timeline["fps"], gain=0.18, pan=0.0)
add(sfx, whoosh(), events["doorOpenFrame"] / timeline["fps"], gain=0.12, pan=0.3)

ambience = street_ambience() * 0.15 + music_pulse() * 0.12
voice_activity = gaussian_filter1d(np.max(np.abs(voice), axis=1), sigma=int(0.055 * SR))
voice_activity = np.clip(voice_activity * 7.0, 0, 1)
ambience *= (1.0 - 0.55 * voice_activity)[:, None]

mix = voice + sfx + ambience
fade_samples = int(0.6 * SR)
mix[-fade_samples:] *= np.linspace(1, 0, fade_samples)[:, None]
peak = float(np.max(np.abs(mix)))
if peak > 0:
    mix *= 0.88 / peak

sfx_dir = ROOT / "public/audio/istanbul/sfx"
sfx_dir.mkdir(parents=True, exist_ok=True)
for name, data in {
    "footstep-a.wav": footstep(0),
    "footstep-b.wav": footstep(1),
    "tram-bell.wav": tram_bell(),
    "phone-ring.wav": phone_ring(),
    "whoosh.wav": whoosh(),
    "tram-brake.wav": tram_brake(),
    "clap.wav": clap(),
    "crowd-cheer.wav": crowd_cheer(),
}.items():
    wavfile.write(sfx_dir / name, SR, (np.clip(data, -1, 1) * 32767).astype(np.int16))

raw_path = ROOT / "out/istanbul-raw-mix.wav"
final_path = ROOT / "public/audio/istanbul/final-mix.wav"
final_path.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(raw_path, SR, (np.clip(mix, -1, 1) * 32767).astype(np.int16))
subprocess.run([
    "ffmpeg", "-y", "-v", "error", "-i", str(raw_path),
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
    "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(final_path),
], check=True)
print(f"Istanbul soundtrack written: {final_path}")
print(f"Mix peak before loudness normalization: {peak:.3f}")
