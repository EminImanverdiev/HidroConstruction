# Video Faylları (Frontend Media Qovluğu)

Bu qovluq saytın **heç bir backend olmadan** birbaşa frontend-dən sürətli video göstərməsi üçündür.

## Video necə əlavə edilir?

1. Videonuzu **MP4 (H.264)** və ya **WebM** formatında sıxın *(Cloudflare Pages limiti hər fayl üçün maksimum 25 MB-dır; ideal ölçü 3–12 MB arasıdır)*.
2. Faylı bu qovluğa (`public/videos/`) kopyalayın. Məsələn:
   - `public/videos/hero.mp4` — Ana səhifənin arxa fon videosu
   - `public/videos/showreel.mp4` — Korporativ təqdimat videosu
   - `public/videos/project-1.mp4` — Konkret layihənin videosu
3. Fayl yolunu müvafiq data faylında qeyd edin:
   - Hero və korporativ video üçün: `src/data/company.ts` (`heroVideoUrl` / `showreelVideoUrl`)
   - Layihə videoları üçün: `src/data/projects.ts` (`videoUrl: '/videos/project-1.mp4'`)

Videolar avtomatik olaraq poster şəkillə birlikdə sürətli yüklənir (`preload="metadata"`).
