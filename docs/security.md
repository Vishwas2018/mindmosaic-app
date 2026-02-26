# Security Headers (Vercel / CDN Recommendation)

Recommended response headers:

- `Content-Security-Policy`: `default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self'; connect-src 'self'`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=()`

Notes:
- Tighten CSP when analytics/APIs are added.
- Avoid broad `unsafe-eval` in production.
