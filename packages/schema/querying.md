# The Fluent Query API

Execute queries with the global `query()` helper or `Query::run()`.

## Basic Querying

```php
use App\Schemas\UserSchema;
use function Jengo\Schema\query;

// Fetch multiple records
$result = query(UserSchema::class)
    ->where('status', 'active')
    ->sort('created_at', 'DESC')
    ->paginate(page: 1, limit: 15)
    ->get();

// Returns Jengo\Schema\Query\DTO\QueryResult
$users      = $result->data;       // Array of User entities
$totalCount = $result->count;      // Total returned rows
$pagination = $result->pagination; // Pagination metadata
```

## Fluent Pagination Mode Selection

The Fluent Query API provides three methods to select pagination mode, useful for controlling pagination behavior from the query setup:

### Using `asCursor()`

```php
// Cursor pagination from the first request (defaults to start cursor)
$result = query(UserSchema::class)
    ->asCursor()
    ->sort('created_at', 'DESC')
    ->limit(10)
    ->get();
```

### Using `asOffset()`

```php
// Offset pagination (default, backward-compatible behavior)
$result = query(UserSchema::class)
    ->asOffset()
    ->paginate(page: 1, limit: 15)
    ->get();
```

### Using `paginationMode()`

```php
// Explicitly set cursor mode
$result = query(UserSchema::class)
    ->paginationMode('cursor')
    ->after($cursor)
    ->limit(10)
    ->get();
```

### Using `paginate()` with mode parameter

```php
// paginate() accepts a 4th $mode parameter
$result = query(UserSchema::class)
    ->paginate(page: 1, limit: 15, mode: 'cursor')
    ->get();
```

All three approaches are backward-compatible: the default mode is `'offset'` unless explicitly changed.
```

## Single Record Retrieval

```php
// Find by primary key directly
$user = query(UserSchema::class)->find(42);

// Find first matching record
$user = query(UserSchema::class)
    ->where('email', 'jane@example.com')
    ->first();
```
