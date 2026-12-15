# The Client Side

When using the Jengo Installer (`jengo new my-app --kit=react`), your client-side architecture is automatically set up in `resources/js/inertia/`.

## Directory Structure

- `resources/js/inertia/pages/`: Contains your Inertia page components. The folder and file names are lowercase.
- `resources/js/inertia/layouts/`: Contains reusable layouts (e.g., `app-layout`, `guest-layout`).
- `resources/js/inertia/inertia.entrypoint.(tsx|ts)`: The main Vite entrypoint that boots the Inertia application.

See the [React](../../guide/starter-kits/react), [Vue](../../guide/starter-kits/vue), and [Svelte](../../guide/starter-kits/svelte) starter kit pages for the full file trees.

## Accessing Shared Data in React (Example)

```tsx
import { usePage } from '@inertiajs/react';

export default function Dashboard() {
    // Access the shared data defined in the BaseController
    const { auth, flash, totalUsers } = usePage().props;

    return (
        <div>
            <h1>Welcome back, {auth.user.username}!</h1>
            {flash.success && <div className="alert">{flash.success}</div>}

            <p>Total Users: {totalUsers}</p>
        </div>
    );
}
```
