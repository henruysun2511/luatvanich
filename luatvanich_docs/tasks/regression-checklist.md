# Regression checks after audit fixes

## Automated tests
Run `npm ci && npm test` in each app, then `npm run build`.
CI runs the same checks for main and pull requests.

## Integration / end-to-end verification (requires a disposable database and configured media storage)
- Create and edit bilingual posts/categories with optional fields empty.
- Create a post with a duplicate slug or invalid linked service: ensure no partial rows remain.
- Publish without permission: ensure saved draft and uploaded images survive; retry must update the same draft.
- Remove all blocks, save and reload: verify old blocks do not reappear.
- Verify public and admin rich-text HTML is sanitized, including pre-existing records.
- Clear office contact fields and image, save and reload; verify coordinates 0 and invalid ranges.
- Login, refresh concurrently, reuse revoked refresh token, deactivate account and change role: verify access.
- Upload/replace/delete images on Cloudinary using disposable assets, verifying shared assets are not removed.
- Verify scheduled publishing and public post/category pages in both languages.
- Verify consultation, notification, SEO, settings, and dashboard flows before production rollout.

## Docker
Copy root .env.example to .env and configure unique credentials and the API URL; configure Cloudinary in the backend environment.
For remote deployments use HTTPS behind a reverse proxy. PostgreSQL is bound to localhost by default; images are stored on Cloudinary.
Rebuild frontend after changing NEXT_PUBLIC_* variables.
Back up database and media before deployment.
