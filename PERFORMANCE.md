# Performance Notes

This project is optimized for Next.js 16 App Router.

## Implemented

- `next/image` handles image optimization with AVIF and WebP enabled in `next.config.ts`.
- `react-player` lazy-loads background video through `components/sub/OptimizedVideo.tsx`.
- `lottie-react` renders a lightweight JSON animation in the performance section instead of heavier motion media.
- Google fonts are loaded with `next/font/google` in the root layout.
- Heavy below-the-fold sections are code-split with `next/dynamic`.
- Bundle analysis is available with `npm run analyze`.
- Video compression runs before builds with `npm run optimize:videos`.
- `compress: true` is enabled for Next.js gzip compression on `next start`.

## App Router guidance

This repo uses the App Router, so the modern equivalents of `getStaticProps` and `getServerSideProps` are:

- Static or mostly static content: route-level `revalidate`, cached server data, or build-time rendering.
- Request-time dynamic content: `fetch(..., { cache: "no-store" })` inside a server component.
- Progressive rendering: `loading.tsx` and `<Suspense>`.

## Compatibility notes

- `next-optimized-images` is intentionally not used because Next.js already provides first-party image optimization and modern output formats.
- Brotli is usually handled by your hosting platform or reverse proxy in front of Next.js. The built-in `compress` option covers gzip for the Node server.
- `fluent-ffmpeg` was archived in May 2025, so this build script works today but should be revisited later if you want the most future-proof video pipeline.
