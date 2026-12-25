# Channel template system

Bu klasör, dört kanal için tekrar kullanılabilir üretim şablonlarını tutar.

## Varsayılan teknik özellikler

- Dikey format: 1080 × 1920 (9:16)
- Kare hızı: 30 FPS
- Çıktı: MP4, H.264, yuv420p, AAC
- Varsayılan süre: 30 saniye; her üretimde değiştirilebilir
- Seslendirme: Her videoda uygun sesten seçilir; şablonlara sabit Voice ID yazılmaz
- ElevenLabs API anahtarı: Bu dosyalarda saklanmaz; `.env.local` içinde tutulur

## Kullanım

1. Her kanal için `channel-template.md` dosyasını kopyalayıp kanal bilgilerini doldur.
2. İçerik fikrini ve süreyi her üretimde belirle.
3. Seslendirmeyi o videonun tonuna göre seç.
4. Test videosunu üret, kontrol et ve ardından günlük üretim şablonunu kullan.

Not: Bu dosyalar çalıştığımız workspace içinde kalıcı şablonlardır. Otomatik takvim veya uzak sunucu hafızası değildir; günlük üretim için tekrar kullanılabilir bir üretim defteri sağlar.
