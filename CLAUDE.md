# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Development shell:** `nix develop` (see `flake.nix`)

**Development server:**

```bash
npm run dev
```

**Build for production:**

```bash
npm run build
```

**Code quality checks:**

```bash
npm run lint      # Run ESLint and Prettier checks
npm run format    # Format code with Prettier
npm run check     # Type checking with svelte-check
```

**Database operations:**

```bash
npm run db:migrate # Create and run migrations in development
npm run db:deploy  # Apply existing migrations
```

## Architecture Overview

BanBan is a Kanban board application built with SvelteKit, featuring:

- **Frontend**: SvelteKit 3, Svelte 5 runes, Tailwind CSS 4, bits-ui (headless components) and Lucide
  icons. `@lucide/svelte` is pinned to 1.96.0: the files of 1.97.0 do not match its `exports`
- **Backend**: SvelteKit form actions and API routes
- **Database**: SQLite with Prisma 7 (`better-sqlite3` driver adapter). Stay on 7: SQLite support in
  Prisma 8 is still in early access
- **Authentication**: own session management (`src/lib/server/session.js`), Argon2id passwords
- **File Storage**: local filesystem, in `STORAGE_DIR` (`./storage` by default)
- Plain JavaScript, type-checked through JSDoc

### Key Directory Structure

- `src/components/` - Reusable Svelte components (Board, Card, List, etc.)
- `src/components/ui/` - Design system: Button, Input, Field, Dialog, and `styles.js` for the class names
  given to bits-ui parts
- `src/routes/` - SvelteKit routes with API endpoints and pages
- `src/lib/server/` - Server-side utilities (auth, database)
- `prisma/` - Database schema and migrations
- `storage/` - File attachments storage (development)

### Database Schema

Core entities managed by Prisma:

- **User** - Authentication and user data
- **Board** - Kanban boards with user associations
- **List** - Columns within boards
- **Card** - Tasks within lists with positioning
- **Action** - Activity tracking for cards
- **Attachment** - File uploads linked to cards
- **Comment** - Card comments
- **CheckList/CheckItem** - Task checklists

### Authentication and Authorization

- `hooks.server.js` requires a session on every route, except the ones in `PUBLIC_ROUTES`
- The session cookie holds a random token; the database only stores its SHA-256 hash
- Every handler must load board resources through the `require*` functions of
  `src/lib/server/access.js`, which check that the user is a member of the board
- Only select the `publicUser` fields of other users: everything returned by `load` reaches the browser
- Read form fields with `src/lib/server/form.js`
- HTML displayed with `{@html}` must go through `sanitize` (`src/lib/server/html.js`) on the server

### Real-time collaboration

- `src/lib/server/events.js` tells the open pages that a board changed (Server-Sent Events), and
  `src/lib/live.svelte.js` loads their data again. Events never carry board data
- Every handler that changes a board, or anything in it, must call `publish` after saving
- In components, reload data with `refresh` (`src/lib/api.js`), not `refreshAll`
- Positions are computed by the server (`src/lib/server/positions.js`): clients send the id of the
  item to place another one `after`
- Descriptions have a version (`descVersion`): saving over a newer one answers 409
- Connections are kept in memory: this only works with a single instance, like SQLite

### File Upload System

- `src/lib/server/storage.js` is the only module that touches the storage directory
- File names are generated; the original name is only stored in the database, for display
- Only images, videos and PDF files are displayed inline, other types are downloaded

### Component conventions

- Use attachments (`{@attach}`) rather than actions (`use:`), which are deprecated
- Use the design tokens of `src/app.css` (`canvas`, `surface`, `raised`, `line`, `ink`, `muted`...)
  rather than raw Tailwind grays. The app is always dark
- Boards and avatars get their color from their id: set `--hue` with `hueOf` (`src/lib/helpers.js`)
- bits-ui closes dialogs on Escape: use the `escapeKey` attachment on forms that Escape should only cancel
- Import icons one by one: `@lucide/svelte/icons/<name>`
- `svelte-dnd-action` does not start a drag from `<button>` elements
- Touch screens: enlarge targets with the `pointer-coarse:` variant, and keep the text of fields at 16px
  or more there, otherwise iOS zooms in. Use `max-sm:`/`sm:` for the layout only

## Testing

No specific test framework is configured. Consider the existing structure when adding tests.

## Deployment

The `Dockerfile` is meant for Coolify (see `README.md`). The container runs the migrations when it
starts, and keeps its database and uploads in `/app/data`.
