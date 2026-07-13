# ShopSphere — Angular 15 + Angular Material Storefront

A real-world e-commerce demo built with **Angular 15** and **Angular Material**, backed by a live public API ([Fake Store API](https://fakestoreapi.com)) rather than mock data.

## Features

- **Product catalog** — grid view pulled live from the API, with search, category filter, and sorting (price/rating).
- **Product detail page** — full description, rating, quantity stepper, add to cart.
- **Cart** — persisted to `localStorage`, quantity adjustment, line-item removal, live subtotal.
- **Checkout** — multi-step Material stepper (shipping → payment → review) with reactive form validation, gated behind login.
- **Auth** — login and registration calling the real API's `/auth/login` and `/users` endpoints, JWT stored and attached to requests via an `HttpInterceptor`, route guard on checkout.
- **Responsive layout** — Material toolbar, cards, and CSS grid that adapt to mobile.

## Tech stack

- Angular 15 (NgModule-based architecture)
- Angular Material 15 + CDK
- RxJS (BehaviorSubjects for cart/auth state)
- Reactive Forms
- Fake Store API (`https://fakestoreapi.com`) as the backend

## Getting started

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

To build for production:

```bash
npm run build
```

Output goes to `dist/angular-ecommerce-store`.

## Test login

The login form is pre-filled with a Fake Store API test account:

- **Username:** `mor_2314`
- **Password:** `83r5^_`

Registration hits the real `/users` endpoint (the API accepts the write but doesn't persist it — that's a known limitation of this particular public API, not the app).

## Pointing at your own backend

All API calls go through three services in `src/app/core/services`:

- `product.service.ts` — product list/detail/category/search
- `auth.service.ts` — login/register/token storage
- `cart.service.ts` — local cart state (swap for a real cart API if you have one)

Change `apiBaseUrl` in `src/environments/environment.ts` (and `.prod.ts`) to point at your own REST API — the service methods and interceptor are already structured to match a typical REST/JWT backend, so most real APIs will need only URL and payload-shape tweaks.

## Project structure

```
src/app/
├── core/
│   ├── models/          # Product, CartItem, User interfaces
│   ├── services/        # ProductService, CartService, AuthService
│   ├── guards/          # AuthGuard (protects /checkout)
│   └── interceptors/    # AuthInterceptor (attaches JWT)
├── layout/
│   ├── header/          # Toolbar, cart badge, user menu
│   └── footer/
├── features/
│   ├── product-list/
│   ├── product-detail/
│   ├── cart/
│   ├── checkout/
│   ├── login/
│   └── register/
└── material.module.ts   # Central Angular Material imports
```
