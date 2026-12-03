# Utility Commands (`optimize`, `clear`, `tinker`, `sqids`, `ai`, `vite`)

`jengo/base` provides utility CLI commands to streamline maintenance, caching, interactive debugging, and AI integration.

---

## 1. Performance Optimization (`jengo:optimize`)

Compiles and pre-caches the complete module discovery manifest:

```bash
php spark jengo:optimize
```

Writes the compiled module mapping to `.jengo/cache/modules.php`, eliminating runtime filesystem scanning across `modules/` in production.

---

## 2. Cache Purging (`jengo:clear`)

Cleans up cached framework artifacts and compiled manifests:

```bash
php spark jengo:clear cache
```

Options:
- `cache`: Clears compiled module manifests and Jengo runtime caches.
- `--all`: Purges CI4 view caches, schema query caches, and temporary build artifacts.

---

## 3. Interactive REPL (`jengo:tinker`)

Launches an interactive PsySH shell with the CodeIgniter 4 application, Jengo modules, and `$app` / `$db` variables preloaded:

```bash
php spark jengo:tinker

# Watch extra directories and auto-preload App & Module classes
php spark jengo:tinker --watch=app/Helpers,packages/core --preload

# Restore the last cached session on startup
php spark jengo:tinker --resume

# Restore a named session
php spark jengo:tinker --resume=before-refactor
```

Inside tinker:
```php
>>> $user = model('UserModel')->first();
>>> echo $user->username;
>>> container(MyService::class)->execute();
```

### Hot Reload, History & Configuration
- **File Watching**: Tinker automatically watches `app/`, `src/`, and `modules/` for `.php` file changes. When a modified file is detected, Tinker performs a warm restart (`pcntl_exec`) so updated class definitions are loaded into memory while **preserving your serializable session variables**, reconstructing existing objects against the new class definitions, and auto-executing the pending command.
- **Syntax-Error Guard**: Runs `php -l` on modified files before restarting; if a syntax error is found, the reload is aborted so your session stays alive.
- **Persistent History**: Command history is saved to `.jengo/cache/tinker_history` across reloads and sessions.
- **Safe Exit**: Leave the REPL with `exit` (or `quit` / `q`), which caches the current session before closing. `Ctrl+C` and `Ctrl+D` are intercepted at the prompt so the shell is never terminated abruptly; terminal state and session cleanup always run.
- **Project Config**: You can configure default watch paths and auto-preloading in `.jengo/config/tinker.php`:
  ```php
  <?php

  return [
      'watch'   => ['packages/core', 'app/Helpers'],
      'preload' => true,
  ];
  ```

### Built-in Tinker Commands

| Command | Description |
| :--- | :--- |
| `preload [target]` | Auto-import `Models`, `Entities`, `Services`, `Controllers`, and `Libraries` from `App` and discovered modules. Filter by group (`preload models`), `preload modules`, or module name (`preload Blog`). |
| `modules` | List all discovered Jengo modules and their paths. |
| `reload` | Manually trigger a hot-reload while keeping session variables. |
| `fresh` | Clear all user-defined variables and restart a clean session. |
| `tables` | List all tables in the current database connection. |
| `schema <table>` | Display columns, types, nullability, keys, and defaults for a table. |
| `sql on \| off` | Toggle live SQL query logging in the REPL. |
| `routes [filter]` | List registered routes (optionally filtered by URI or handler). |
| `cfg <Name>` | Dump a CodeIgniter config class (e.g., `cfg App`, `cfg Filters`). |
| `env` | Show `ENVIRONMENT`, PHP/CI versions, base URL, and DB info. |
| `vars` | List all variables currently in scope and their types. |
| `clear` | Clear the terminal screen. |
| `exit` (or `quit`, `q`) | Cache the current session and leave the REPL. |
| `commands` | Show the built-in command reference table. |

---

## 4. Sqids Obfuscation CLI (`jengo:sqids`)

Encode and decode numeric database IDs directly from your terminal:

```bash
# Encode ID
php spark jengo:sqids hash 42

# Decode Hash
php spark jengo:sqids unhash "b9X"
```

---

## 5. AI Rules & Manifest Discovery (`jengo:ai`)

Scans your application and installed packages for AI capabilities, tools, and schema endpoints, compiling an updated AI context manifest:

```bash
php spark jengo:ai discover
```

Generates:
- `.jengo/ai/manifest.json`: Structured capability map for AI subagents.
- `.jengo/ai/rules.md`: Project-specific AI coding rules.
- `.cursorrules` / `.clinerules`: Syncs active IDE rule files.

---

## 6. Project & Environment Sync (`jengo:sync`)

Repairs and reconstructs the `.jengo` directory structure, ensuring consistency across development machines and CI/CD environments:

```bash
php spark jengo:sync
```

What it does:
- Ensures the 4-tier directory layout exists (`.jengo/config/`, `.jengo/cache/`, `.jengo/ai/`, `.jengo/generated/`).
- Fixes `.jengo/.gitignore` so only ephemeral cache is ignored (`cache/`), allowing configuration metadata (`config/installers.php`, `config/vite.json`, etc.) to be tracked in Git.
- Detects installed Jengo packages from `composer.json` and `vendor/` to rebuild `.jengo/config/installers.php`.
- Rescans and synchronizes all active Vite entrypoints into `.jengo/config/vite.json`.

Options:
- `--force`: Force complete regeneration and rewrite of tracking and entrypoint files.

---

## 7. Vite Configuration Diagnostics (`jengo:vite`)

Inspects and verifies your frontend Vite integration:

```bash
php spark jengo:vite config
```

Verifies:
- `vite.config.js` or `vite.config.ts` existence and entrypoints
- `public/build/manifest.json` hot-reload state
- Development server status on `http://localhost:5173`
