VİDEO ƏLAVƏ ETMƏK ÜÇÜN TƏLİMAT (Backend tələb olunmur)
=======================================================

1. Videonuzu MP4 (H.264) formatında bu qovluğa (assets/videos/) kopyalayın:
   - assets/videos/hero.mp4      -> Ana səhifənin arxa fon videosu
   - assets/videos/showreel.mp4  -> Ana səhifədəki "Video icmal" bölməsi
   - assets/videos/layihe-1.mp4  -> İstənilən layihənin öz səhifəsindəki video

2. script.js faylını açın və yolunu qeyd edin:
   - heroVideo: 'assets/videos/hero.mp4'
   - showreelVideo: 'assets/videos/showreel.mp4'
   - Layihələrdə: video: 'assets/videos/layihe-1.mp4'

Qeyd: Cloudflare Pages-də pulsuz yayımlayarkən hər video faylının ölçüsü 25 MB-dan az olmalıdır (1080p sıxılmış MP4 üçün 5–15 MB idealdır).
