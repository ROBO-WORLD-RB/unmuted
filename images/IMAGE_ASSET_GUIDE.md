# Image Asset Guide

Drop real files at the exact paths below. Every image is optional in code: if a file is missing, the site shows a gradient placeholder and keeps its layout. Paths are defined in `src/lib/assets.ts`.

Images uploaded in the admin dashboard (artist portraits, gallery photos, edition hero) are stored in Supabase Storage (`site-media` bucket, 4 MB max, JPEG/PNG/WebP/AVIF) and do **not** use this folder.

General rules: Christ-centred, worship and performance imagery only. No generic stock. Use JPG or WebP (AVIF is fine), sRGB, compressed. Next.js converts to AVIF/WebP and resizes automatically, so supply the largest sensible size. Provide people's photos only with their permission.

| File | Size (px) | Ratio | Where it appears | What it should show | Status |
|---|---|---|---|---|---|
| `branding/unmuted-logo.svg` | vector | ~5:1 | Brand mark on light/colour use | Colour logo | Provided (replace with final brand art) |
| `branding/unmuted-logo-white.svg` | vector | ~5:1 | Header/footer on dark | All-white logo | Provided (replace with final brand art) |
| `branding/unmuted-icon.svg` | vector | 1:1 | Favicon, small marks | Square icon mark | Provided (replace with final brand art) |
| `hero/hero-main.jpg` | 2400x1350 | 16:9 | Home hero backdrop | Dark, cinematic concert or stage scene, blue/violet light, room for large type. Under 400 KB | Recommended for launch |
| `hero/hero-microphone.png` | 1600x2000 | 4:5 | Hero centrepiece | Professional microphone, transparent background, dramatic rim light | Optional (SVG mic is the fallback) |
| `hero/hero-background.jpg` | 2400x1350 | 16:9 | Hero depth layer | Atmospheric haze, lights, no focal subject. Under 300 KB | Optional |
| `founder/jeffrey-de-rapper.jpg` | 1200x1500 | 4:5 | Presenter section | Portrait of Jeffrey De Rapper, shoulders up, good light | Mandatory for launch |
| `artists/artist-placeholder.jpg` | 1000x1250 | 4:5 | Artist cards with no portrait | Neutral dark branded placeholder, no face | Optional |
| `concert/concert-stage.jpg` | 2000x1125 | 16:9 | Inaugural edition section | Stage with lighting, ideally from an event or rehearsal | Recommended |
| `concert/concert-crowd.jpg` | 2000x1125 | 16:9 | Movement/media sections | Crowd with raised hands, from behind or at distance | Recommended |
| `worship/worship-moment.jpg` | 1600x1200 | 4:3 | Experience section | Genuine moment of worship | Recommended |
| `worship/raised-hands.jpg` | 1600x1200 | 4:3 | Final declaration/vision | Raised hands silhouetted against stage light | Recommended |
| `gallery/gallery-01.jpg` to `gallery-03.jpg` | 1600 on long edge | mixed (3:2, 4:5, 1:1) | Gallery placeholders until real media is uploaded | Event or rehearsal photos | Optional |
| `backgrounds/dark-texture.jpg` | 1920x1080 | 16:9 | Section backgrounds | Dark subtle texture (grain, concrete, fabric), low contrast. Under 200 KB | Optional |
| `backgrounds/stage-lights.jpg` | 2400x1350 | 16:9 | Final declaration backdrop | Beams of blue/violet stage light in haze | Optional |

## Other folders

- `icons/`, `textures/`: reserved for custom SVG icons and tiling textures you add later. Nothing is required.
- `videos/`: short looping background clips (MP4/WebM, under 5 MB, muted, no audio track needed). Not required. Event videos are added as links (YouTube/Vimeo) or files in the admin dashboard.

## Quality checklist

- Hero images under 400 KB; others under 300 KB when possible.
- Faces in the upper third of portraits (cards crop to the centre).
- Avoid text baked into images.
- Write descriptive alt text when adding media in the admin dashboard.

## Official event flyer (supplied)

| File | Size | Used for |
| --- | --- | --- |
| `concert/event-flyer.jpg` | 1280 x 1280 (1:1) | Poster in the home "Inaugural edition" section and on `/event`, and the social share image (`/opengraph-image`). Set per edition via the edition's hero image in `/admin`. Mandatory for the 2026 edition: already in place. |
