# Serve media from an R2 custom domain

Media is served by Cloudflare straight from the R2 bucket, on `media.99stud.com`. Previews use `media-preview.99stud.com` for the preview bucket, and local dev keeps Payload's `/api/media/file/…` route because the local R2 emulator has no public address. Before this, every media request ran the Worker and Payload. Media was already readable by anyone, so serving it from the edge costs nothing per request and gives up nothing.

## Considered options

- **Point a Worker route at the 99front Worker**: only the hostname changes; every image still runs Payload.
- **Write a dedicated media Worker**: allows custom headers or auth, but it's one more thing to deploy, for needs we don't have.

## Consequences

- Payload's access control does not apply to media (`disablePayloadAccessControl`). A `read` rule on the Media collection would silently do nothing, and a file uploaded to a draft post is public at a guessable address. Private media would need a different design, not a `read` rule.
- Old `99stud.com/api/media/file/:filename` addresses permanently redirect to `media.99stud.com/:filename`, so the share image's cached address keeps working.
- The cache policy lives in a Cloudflare Cache Rule on the media hostnames, not in the repo, because R2 objects carry no `Cache-Control`: the edge and browsers each keep a file for a day. Filenames are not content-hashed, so a replaced file can be stale for up to two days unless the edge copy is purged.
