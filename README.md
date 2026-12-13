# Barber Reservation

Monorepo for a barbershop reservation system (Airbnb-style booking UX).

| Folder      | Stack                                                                      | Purpose                                  |
| ----------- | -------------------------------------------------------------------------- | ---------------------------------------- |
| `backend/`  | Laravel 13, Backpack 7 (Tabler theme), Spatie Permission, Sanctum, SQLite  | REST API (`/api/v1`) + admin panel (`/admin`) |
| `mobile/`   | Expo SDK 58 (React Native), Expo Router, NativeWind (Tailwind), shadcn-style UI | Customer app                       |

> **shadcn/ui on React Native:** shadcn/ui is a web (Radix) library, so the mobile app uses the same
> approach as [react-native-reusables](https://github.com/founded-labs/react-native-reusables) — the RN port
> of shadcn: `cva` variants, `cn()` helper, and CSS-variable design tokens. Components live in
> `mobile/src/components/ui/` and are yours to edit.

---

## Quick start

### 1. Backend

```bash
cd backend
composer install
cp .env.example .env && php artisan key:generate
touch database/database.sqlite
php artisan migrate:fresh --seed
php artisan serve --host=0.0.0.0 --port=8000
```

Admin panel: http://localhost:8000/admin

| Email                    | Password   | Role          | Admin access                          |
| ------------------------ | ---------- | ------------- | ------------------------------------- |
| superadmin@example.com   | `password` | `super-admin` | Everything (bypasses all checks)      |
| admin@example.com        | `password` | `admin`       | Users, Shops                          |
| owner@example.com        | `password` | `shop-owner`  | Own shops only                        |
| customer@example.com     | `password` | `customer`    | None — mobile app only (403 on /admin) |

Run tests: `php artisan test`

### 2. Mobile

```bash
cd mobile
npm install
cp .env.example .env   # set EXPO_PUBLIC_API_URL (see comments in the file)
npx expo start         # press i / a / w for iOS, Android, web
```

---

## Roles & permissions

Defined in one place: `backend/app/Support/Acl.php`, seeded by `RolesAndPermissionsSeeder`.

| Permission           | super-admin | admin | shop-owner | customer |
| -------------------- | :---------: | :---: | :--------: | :------: |
| `access admin panel` | ✅ | ✅ | ✅ | — |
| `manage users`       | ✅ | ✅ | — | — |
| `manage roles`       | ✅ | — | — | — |
| `manage permissions` | ✅ | — | — | — |
| `manage shops`       | ✅ | ✅ | ✅ (own only) | — |

Enforced at three layers:
1. `CheckIfAdmin` middleware — only users with `access admin panel` (and `is_active`) enter `/admin`.
2. Route middleware `can:<permission>` on every CRUD (`routes/backpack/custom.php`, `routes/backpack/permissionmanager.php`).
3. Sidebar items hidden with `@can` (`resources/views/vendor/backpack/ui/inc/menu_items.blade.php`).

Roles/permissions can also be edited in the UI: **Admin → Access control**.

## API (v1)

| Method | Endpoint                 | Auth   | Notes                                   |
| ------ | ------------------------ | ------ | --------------------------------------- |
| POST   | `/api/v1/auth/register`  | –      | Creates a `customer`, returns token     |
| POST   | `/api/v1/auth/login`     | –      | Returns Sanctum bearer token            |
| GET    | `/api/v1/auth/me`        | Bearer | Current user + roles + permissions      |
| POST   | `/api/v1/auth/logout`    | Bearer | Revokes current token                   |
| GET    | `/api/v1/shops`          | –      | `?q=&city=&sort=rating|price|newest`    |
| GET    | `/api/v1/shops/{slug}`   | –      | Shop detail                             |
| GET    | `/api/v1/cities`         | –      | Distinct cities for filters             |

## Project structure

```
backend/
  app/Support/Acl.php                     roles & permissions (single source of truth)
  app/Http/Controllers/Api/               mobile API (Auth, Shop)
  app/Http/Controllers/Admin/             Backpack CRUD controllers
  app/Http/Middleware/CheckIfAdmin.php    admin panel gate
  routes/api.php                          /api/v1
  routes/backpack/                        admin routes (permission-guarded)
  database/seeders/                       roles, demo users, demo shops

mobile/src/
  app/                    Expo Router screens
    (tabs)/index.tsx      Explore — search pill, city tabs, listing feed
    (tabs)/bookings.tsx   Bookings (placeholder)
    (tabs)/profile.tsx    Profile / login prompt / logout
    (auth)/login.tsx      Login modal
    (auth)/register.tsx   Sign-up modal
    search.tsx            "Where to?" search modal
    shop/[slug].tsx       Shop detail with sticky Reserve bar
    about.tsx             About page
  components/ui/          shadcn-style primitives (Button, Input, Card, Badge, Text, …)
  components/             feature components (ShopCard, SearchPill, CityTabs, …)
  lib/                    api client, auth context, token storage, types
  global.css              design tokens (Airbnb palette, #FF385C primary)
```

## Notes

- `Shop` is a **placeholder** listing entity so search has data; it will be reshaped once the business
  domain (services, barbers, time slots, bookings) is agreed.
- Backpack loads its CSS/JS via **Basset**, which downloads from CDNs on first use (`php artisan basset:cache`
  runs after `composer install`). Your machine needs internet access the first time.
