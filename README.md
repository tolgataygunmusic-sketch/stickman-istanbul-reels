# Stickman Istanbul Reels

Dikey 2D stickman animasyon kısa filmleri için Remotion üretim projesi.

## İçerik

- `channels/`: Kanal şablonları ve video brief dosyaları
- Channel 01: `Dracula` örneği, özgün senaryo ve tamamlanmış test videosu
- İstanbul konsepti: beyaz başlı, kulaklıklı stickman karakteri ve detaylı şehir sahneleri için uyarlama

## Teknik özellikler

- 1080 × 1920 (9:16)
- 30 FPS
- H.264 / yuv420p
- AAC stereo, 48 kHz
- Yerel Poppins SemiBold fontu
- ElevenLabs gerekmez; seslendirme bu projede yerel üretim akışıyla hazırlanır

## Kurulum

Node.js 20+ gereklidir.

```bash
npm ci
npm run dev
```

Render ve doğrulama:

```bash
npm run render:reel
npm run validate
```

Timeline ve ses karışımı yeniden üretilecekse ayrıca `ffprobe`, `ffmpeg` ve Python 3 ile NumPy/SciPy gerekir:

```bash
npm run timeline
npm run audio
```

## Yapı

- `src/components/`: Stickman, çevre, kamera ve altyazı bileşenleri
- `src/animation/`: Yürüme, jest, mimik, lip-sync ve kamera animasyonları
- `src/config/`: Video ve ses zamanlaması
- `public/audio/`: Yerel ses varlıkları
- `scripts/`: Timeline, ses karışımı ve çıktı doğrulama betikleri
- `channels/`: Kanal ve video şablonları

Üretim çıktıları `out/` içine yazılır ve Git’e dahil edilmez.
