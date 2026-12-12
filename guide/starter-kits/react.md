# React 19 Starter Kit

The React kit is a single-page application. Pages render in the browser with React 19, and Inertia.js connects them to CodeIgniter routes. No separate API is needed.

Choose this kit when your app has a lot of interaction, or when your team already knows React.

## Quick start

```bash
composer global require jengo/installer
jengo new my-app --kit=react --auth=jengo --db=sqlite
```

Then start the app:

```bash
cd my-app
jengo dev
```

Open `http://localhost:8080`.

`jengo dev` starts the PHP server, the Vite server, the queue listener, and the broadcast listener together.

## What you get

```
my-app/
├── app/
│   ├── Controllers/
│   │   ├── Home.php
│   │   └── Dashboard.php
│   ├── Filters/
│   │   └── HandleInertiaRequests.php
│   └── Views/
│       └── app.php                    # Inertia root template
├── resources/js/inertia/
│   ├── inertia.entrypoint.tsx         # boots React and Inertia
│   ├── layouts/
│   │   ├── app-layout.tsx
│   │   └── guest-layout.tsx
│   └── pages/
│       ├── welcome.tsx
│       ├── dashboard.tsx
│       ├── error.tsx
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

The file `resources/js/inertia/pages/dashboard.tsx` receives `totalUsers` as a prop:

```tsx
export default function Dashboard({ totalUsers }: { totalUsers: number }) {
    return <h1>Total users: {totalUsers}</h1>;
}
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
php spark jengo:install auth --kit=react
php spark migrate
```

## Standalone install (no `jengo new`)

Inside an existing CodeIgniter 4 app:

```bash
php spark jengo:install vite
php spark jengo:install typescript
php spark jengo:install inertia --framework=react
php spark jengo:install auth --kit=react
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
