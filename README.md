# BanBan the Kanban board

![screenshot](https://github.com/m0g/banban/blob/main/screenshot.png?raw=true)

## Local development

With [Nix](https://nixos.org) (flakes enabled), `nix develop` opens a shell with the right versions of
Node.js, SQLite and the Prisma engine. Without Nix, install Node.js 24.

```bash
nix develop
cp .env.example .env
npm install
npm run db:deploy   # create or update the database
npm run dev         # add "-- --host" to open it from other devices
```

Before committing: `npm run format`, `npm run lint` and `npm run check`.

## Deploying on Coolify

1. Create a new resource from this Git repository, with the **Dockerfile** build pack.
   **Docker Compose** works too: it already declares the volume of step 3.
2. Set **Ports Exposes** to `3000` and choose a domain, with `https://`.
3. In **Persistent Storage**, add a **volume** mounted on `/app/data`. It holds the database and the
   uploads: without it, **everything is lost on each deployment**. Prefer a volume over a bind mount,
   which would have to be writable by the user with uid 1000.
4. Set the environment variables:

   | Variable          | Value                        |                                                        |
   | ----------------- | ---------------------------- | ------------------------------------------------------ |
   | `ORIGIN`          | `https://banban.example.com` | Optional. Only if the domain is not detected correctly |
   | `ADDRESS_HEADER`  | `x-forwarded-for`            | Recommended. Limits sign-in attempts per visitor       |
   | `DISABLE_SIGNUP`  | `true`                       | Optional. Set it once everyone has an account          |
   | `BODY_SIZE_LIMIT` | `50M`                        | Optional. Maximum size of an upload (`50M` by default) |

   `ADDRESS_HEADER` must only be set behind a proxy. If there is another one in front of Coolify, such
   as Cloudflare, use its header instead (`cf-connecting-ip`).

5. Deploy. Migrations run when the container starts, and the image has a health check on `/healthz`.

Boards are updated live through long-lived requests to `/boards/<id>/events`: the proxy must not buffer
them. It should support HTTP/2, as browsers only open about 6 connections, one per open board, with
HTTP/1.1.

SQLite allows a single instance: do not scale the app to several replicas. Back up the `/app/data`
volume regularly.

## Self-hosting with Docker Compose

```bash
docker compose up -d
```

Put it behind a reverse proxy that serves it over HTTPS and forwards the `Host` header. To try the image
locally, set `ORIGIN=http://localhost:3000`. If forms fail with "Cross-site POST form submissions are
forbidden", set `ORIGIN` to the exact URL shown in the browser. Session cookies require HTTPS, except on `localhost`.
