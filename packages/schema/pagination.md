# Pagination & Infinite Scrolling

## 1. Traditional Offset Pagination

```php
$result = query(UserSchema::class)
    ->paginate(page: 2, limit: 10)
    ->get();

$pagination = $result->pagination;

echo $pagination->page;        // 2
echo $pagination->limit;       // 10
echo $pagination->total;       // e.g. 84
echo $pagination->totalPages;  // 9
echo $pagination->hasMore;     // true
echo $pagination->nextPage;    // 3
echo $pagination->prevPage;    // 1
```

## 2. Cursor Pagination (Infinite Scrolling)

Opaque base64 cursors provide zero-offset performance degradation for infinite scroll feeds:

```php
// Initial request
$firstPage = query(UserFileSchema::class)
    ->sort('size', 'ASC')
    ->limit(10)
    ->get();

$nextCursor = $firstPage->pagination->nextCursor;

// Next request passing the cursor token
$nextPage = query(UserFileSchema::class)
    ->sort('size', 'ASC')
    ->after($nextCursor)
    ->limit(10)
    ->get();
```

### Cursor pagination response metadata

When a request uses a cursor (`after(<cursor>)`), the pagination metadata reflects the cursor-based position:

- `pagination->page` is the offset page that contains the data returned for the cursor request (derived from the cursor position and the limit). For example, with 10 rows and `limit(5)`, a request using the cursor of the first page (which returned ids 1-5) returns ids 6-10 and reports `page = 2`.
- `pagination->hasMore` is `true` only when more rows exist after the returned data.
- `pagination->nextCursor` is set only when there are more rows after the returned data; it is the cursor of the last returned row.
- The links are cursor-based: they use the `after` query param instead of the `page` param. When there is a next cursor, the links contain a `Next` link whose URL carries the next cursor via `after=<cursor>`.

## 3. Fluent Pagination Mode Selection

The `FluentQueryAPI` provides three ways to select pagination mode, useful for building infinite scroll interfaces or controlling pagination behavior from the first request:

### `asCursor()`

Switches to cursor pagination mode. When used without an explicit `after()` cursor, defaults to a start-from-beginning cursor (`eyJ2IjoxMCwiayI6MTB9` → `{"v":0,"k":0}`).

```php
// Cursor pagination from the first request
$result = query(UserSchema::class)
    ->asCursor()
    ->sort('created_at', 'DESC')
    ->limit(10)
    ->get();
```

### `asOffset()`

Switches to offset pagination mode (the default, backward-compatible behavior).

```php
// Offset pagination (default behavior unchanged)
$result = query(UserSchema::class)
    ->asOffset()
    ->paginate(page: 1, limit: 15)
    ->get();
```

### `paginationMode(string $mode)`

Explicitly sets the pagination mode. Accepts `'cursor'` or `'offset'`.

```php
// Explicit cursor mode
$result = query(UserSchema::class)
    ->paginationMode('cursor')
    ->after($cursor)
    ->limit(10)
    ->get();
```

### Using with `paginate()`

The `paginate()` method also accepts a 4th `$mode` parameter:

```php
// Using paginate with cursor mode
$result = query(UserSchema::class)
    ->paginate(page: 1, limit: 15, mode: 'cursor')
    ->get();
```

---

## 4. Pagination Clamping

Prevent empty screens when users request out-of-range pages (e.g. after deleting records or following a stale URL).

By default, clamping is set to `'auto'` context-aware mode:

- **UI / Web requests** (standard web navigation and Inertia.js requests): Clamping is **enabled by default**, automatically snapping out-of-bounds page requests to the last valid page.
- **Pure API requests** (`/api/*` endpoints, `Accept: application/json` without Inertia, or cursor pagination): Clamping is **disabled by default**, allowing API clients and infinite scroll components to receive empty datasets (`data: []`) to know when to stop fetching.

```php
// In a UI/Inertia controller, requesting page 99 when only 5 pages exist
// automatically clamps to page 5:
$result = query(UserSchema::class)
    ->paginate(page: 99, limit: 10)
    ->get();

// Clamping transparency metadata
echo $result->pagination->page;          // 5 (actual page returned)
echo $result->pagination->clamped;       // true
echo $result->pagination->requestedPage; // 99 (original requested page)

// Explicit overrides:
query(UserSchema::class)->clamp(false); // Force off (e.g. for infinite scroll)
query(UserSchema::class)->clamp(true);  // Force on
```

You can customize the global clamping default in `app/Config/JengoSchema.php`:

```php
// 'auto' (context-aware), true (always on), or false (always off)
public bool|string $clamp = 'auto';
```
