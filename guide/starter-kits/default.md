# Default Starter Kit

The Default kit is the classic Jengo application. It renders pages on the server with PHP views, and it uses Tailwind CSS and Vite for styling.

Choose this kit when you do not need a JavaScript framework. It is the smallest kit, and it is the easiest to read.

## Quick start

```bash
composer global require jengo/installer
jengo new my-app --kit=default --db=sqlite
```

Then start the app:

```bash
cd my-app
jengo dev
```

Open `http://localhost:8080`.

## What you get

```
my-app/
├── app/
│   ├── Config/
│   │   └── Routes.php          # home and dashboard routes
│   ├── Controllers/
│   │   ├── Home.php
│   │   └── Dashboard.php
│   └── Views/
│       ├── layouts/
│       │   ├── base.layout.php
│       │   ├── app.layout.php
│       │   └── partials/       # header and footer
│       └── pages/
│           ├── home.page.php
│           └── dashboard.page.php
├── public/
│   ├── images/logo.png
│   └── favicon files
├── package.json
└── vite.config.ts
```

The home page and the dashboard already work. Replace the content in `app/Views/pages/` to make the app yours.

## Add authentication

Authentication adds login, registration, password reset, and the account dashboard:

```bash
jengo new my-app --kit=default --auth=jengo
```

Later, inside an existing app:

```bash
php spark jengo:install auth
php spark migrate
```

The Default kit uses standard PHP views for auth pages. No JavaScript build is needed for these pages.

## Notes

- `--kit=default` runs the `blueprint` installer. The installer id is `blueprint`, so `php spark jengo:install blueprint` also works.
- The kit uses Tailwind CSS from `resources/css/` and the Vite entrypoint from `package.json`.

## Next steps

- [Authentication](../../packages/auth/)
- [Database and schemas](../database)
- [The Installer](../installer)
