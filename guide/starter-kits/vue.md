# Vue 3 Starter Kit

The Vue kit is a single-page application. Pages render in the browser with Vue 3, and Inertia.js connects them to CodeIgniter routes. No separate API is needed.

Choose this kit when you want a SPA that is easy to grow, or when your team already knows Vue.

## Quick start

```bash
composer global require jengo/installer
jengo new my-app --kit=vue --auth=jengo --db=sqlite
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
│   ├── Controllers/
│   ├── Filters/
│   │   └── HandleInertiaRequests.php
│   └── Views/
│       └── app.php                    # Inertia root template
├── resources/js/inertia/
│   ├── inertia.entrypoint.ts          # boots Vue and Inertia
│   ├── layouts/
│   │   ├── app-layout.vue
│   │   └── guest-layout.vue
│   └── pages/
│       ├── welcome.vue
│       ├── dashboard.vue
│       ├── error.vue
│       └── auth/                      # login, register, 2FA, and more
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## How pages work

A controller returns an Inertia page by name:

```php
namespace App\Controllers;

use Jengo\Inertia\Inertia;

class DashboardController extends BaseController
{
    public function index()
    {
        return Inertia::render('dashboard', [
            'totalUsers' => 150,
        ]);
    }
}
```

The file `resources/js/inertia/pages/dashboard.vue` receives `totalUsers` as a prop:

```vue
<script setup lang="ts">
defineProps<{ totalUsers: number }>();
</script>

<template>
    <h1>Total users: {{ totalUsers }}</h1>
</template>
```

Shared data, such as the logged-in user, is available on every page through `usePage().props`.

## Add authentication

The quick start command above already adds Jengo Auth. The installer publishes these pages to `resources/js/inertia/pages/auth/`:

- login and registration
- password reset and set password
- email activation and magic link
- two-factor challenge and settings
- sudo challenge, tokens, and connected accounts

Add auth to an existing app:

```bash
php spark jengo:install auth --kit=vue
php spark migrate
```

## Standalone install (no `jengo new`)

Inside an existing CodeIgniter 4 app:

```bash
php spark jengo:install vite
php spark jengo:install typescript
php spark jengo:install inertia --framework=vue
php spark jengo:install auth --kit=vue
php spark migrate
```

The `inertia` installer asks which auth provider you use. Pass `--auth=jengo`, `--auth=shield`, or `--auth=none` to skip the question.

## Requirements

- PHP 8.2 or higher
- Composer
- Node.js and npm, pnpm, yarn, or bun

## Next steps

- [Inertia client side](../../packages/inertia/client-side)
- [Authentication](../../packages/auth/)
- [API suite](../../packages/api/)
- [The Installer](../installer)
