# Starter Kits

A starter kit gives you a complete application from one command. It includes routing, a working page, Vite, Tailwind CSS, and the folder structure that the rest of the docs use.

Pick a kit, run its command, and start your app.

## Which kit should I use?

| Kit | Front end | Best for |
| :--- | :--- | :--- |
| [Default](./default) | PHP views, Tailwind CSS, Vite | Small apps, admin panels, and teams that do not want a JavaScript framework. |
| [React 19](./react) | React 19 with Inertia.js | Apps with a lot of interaction, dashboards, and teams that know React. |
| [Vue 3](./vue) | Vue 3 with Inertia.js | Apps that grow over time, and teams that want a gentle SPA. |
| [Svelte 5](./svelte) | Svelte 5 with Inertia.js | Fast apps with small bundles, and teams that like simple components. |

All four kits use the same PHP backend, the same auth engine, and the same package system. You can change the front end later.

## One command per kit

```bash
# Default: PHP views + Tailwind + Vite
jengo new my-app --kit=default

# React 19 + Inertia
jengo new my-app --kit=react --auth=jengo

# Vue 3 + Inertia
jengo new my-app --kit=vue --auth=jengo

# Svelte 5 + Inertia
jengo new my-app --kit=svelte --auth=jengo
```

Before you run a kit command, install the installer once:

```bash
composer global require jengo/installer
```

Then run one command above. The installer creates the app, installs the PHP and Node packages, sets up the database, and writes a first commit.

## What every kit includes

- CodeIgniter 4 application with a working home page and dashboard.
- Vite development server with hot reload.
- Tailwind CSS.
- SQLite database, ready for migrations.
- A Git repository with an initial commit.
- A `jengo dev` command that starts PHP, Vite, and the queue listener together.

## Add packages later

Each kit is a starting point, not a limit. Add a package at any time:

```bash
php spark jengo:install api
php spark jengo:install schema
php spark jengo:install storage
php spark jengo:install broadcasting
php spark jengo:install ai
php spark jengo:install pdf
```

Read [The Installer](../installer) for the full flag list and the standalone commands.

## Requirements

- PHP 8.2 or higher
- Composer
- Node.js with npm, pnpm, yarn, or bun

## Next steps

1. Pick a kit above.
2. Start the app with `jengo dev`.
3. Add [authentication](../auth) or [an API](../api).
