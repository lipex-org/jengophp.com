# Getting Started

Welcome to Jengo, the premium ecosystem for rapid CodeIgniter 4 development.

You can create a complete application with one command. This page shows the short path. The [Starter Kits](./starter-kits/) section shows each kit in detail.

## 1. Install the installer

```bash
composer global require jengo/installer
```

Make sure your global Composer `bin` directory is in your `PATH`.

## 2. Create an app

Pick a kit and run one command:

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

The installer creates the application, installs the PHP and Node packages, configures SQLite, and makes a first Git commit.

Not sure which kit to pick? Read [Which kit should I use?](./starter-kits/#which-kit-should-i-use).

## 3. Start the app

```bash
cd my-app
jengo dev
```

This starts the PHP server, the Vite server, the queue listener, and the broadcast listener in one terminal. Open `http://localhost:8080`.

You can also start the servers one at a time:

```bash
php spark serve
npm run dev
```

## 4. Add what you need

Inside the app, add packages at any time:

```bash
php spark jengo:install api
php spark jengo:install schema
php spark jengo:install auth
php spark migrate
```

Read [The Installer](./installer) for the full list of installers and flags.

## Requirements

- PHP 8.2 or higher
- Composer
- Node.js with npm, pnpm, yarn, or bun

## Where to go next

- [Starter Kits](./starter-kits/): compare the four kits and see their file trees.
- [Authentication](./auth): login, registration, 2FA, and roles.
- [The Installer](./installer): interactive mode, flags, and standalone installers.
- [Database and Schemas](./database): define tables and query them.
