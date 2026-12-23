# Quick Start

## 1. Authentication State

```php
// Check if current visitor is authenticated
if (auth()->check()) {
    $user   = auth()->user(); // Jengo\Auth\Entities\User
    $userId = auth()->id();
}

// Check if visitor is a guest
if (auth()->guest()) {
    return redirect()->to('/login');
}
```

## 2. Attempting Logins

```php
$credentials = [
    'email'    => $this->request->getPost('email'),
    'password' => $this->request->getPost('password'),
];

$result = auth()->attempt($credentials, remember: true);

if ($result->isSuccessful()) {
    return redirect()->to('/dashboard');
}

return redirect()->back()->with('error', $result->getMessage());
```

## 3. Personal Access Tokens

Issue scoped tokens for API or mobile clients:

```php
$user = auth()->user();

// Create token with specific abilities/scopes and optional expiration / custom prefix
$token = auth()->createTokenFor(
    user: $user,
    name: 'mobile-app',
    abilities: ['posts.read', 'posts.create'],
    expiresAt: new DateTime('+90 days'),
    prefix: 'acumen_pat_' // Optional custom prefix override
);

// Plaintext token is only displayed once
echo $token->plainTextToken; // e.g. "acumen_pat_7a8f9c1b2e3d4..."
```

---

## 4. Feature Switches

Opt-out features are configured in `app/Config/Auth.php` under the `features` array. Each feature is an array whose first key is `enabled` (true/false). Features are enabled by default, so you only need to set a feature to `false` to turn it off.

```php
// app/Config/Auth.php
public array $features = [
    'case_insensitive_emails' => [
        'enabled' => false, // Emails are matched case-sensitively
    ],
    'registration' => [
        'enabled' => false, // Disables registration routes and endpoints
    ],
];
```

| Feature | Default | Description |
| :--- | :--- | :--- |
| `case_insensitive_emails` | `true` | Trims and lowercases emails on write and looks up emails without case sensitivity. |
| `login` | `true` | Enables login routes and controllers. |
| `registration` | `true` | Enables registration routes and controllers. |
| `password_reset` | `true` | Enables forgot and reset password routes and controllers. |
| `magic_link` | `true` | Enables magic link routes and controllers. |
| `remembering` | `true` | Enables the remember-me option on login. |
| `tokens` | `true` | Enables personal access token routes and controllers. |
| `social` | `true` | Enables social / OAuth routes, controllers, and identity management. Also holds `auto_link_verified_email` and `providers`. |
| `sudo` | `true` | Enables Sudo mode routes and controllers. Also holds `lifetime` and `factors`. |
| `two_factor` | `true` | Enables two-factor settings routes and controllers. Also holds `drivers` and `default`. |

The old flags (`allowLogin`, `allowRegistration`, `allowMagicLink`, `allowPasswordReset`, `allowRemembering`, `allowTokens`, `allowSocial`, `social`, `sudo`, and `twoFactor`) are deprecated. They still work during the deprecation period, but use the `features` array for new configurations.

You can also read features from code:

```php
if (auth()->features()->enabled('case_insensitive_emails')) {
    // ...
}
```

Existing email identities are lowercased by the package migration. Rows with duplicate emails are skipped and a warning is logged so you can resolve them manually.

---

## 5. Extending User Entity with Macros

Since `Jengo\Auth\Entities\User` extends `BaseEntity`, you can dynamically add helper methods and domain behaviors using macros:

```php
use Jengo\Auth\Entities\User;

// Register an instance macro
User::macro('hasCompletedOnboarding', function (): bool {
    /** @var User $this */
    return (bool) $this->active && !empty($this->username);
});

// Use the macro anywhere
if (auth()->user()->hasCompletedOnboarding()) {
    // ...
}
```
