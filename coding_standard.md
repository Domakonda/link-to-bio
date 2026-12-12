# Coding standard

Lint or test a rule where you can, and run it in `make check`.

## Both

- No dependency, folder or abstraction before something needs it.
- The API owns every request and response shape. A test on each side pins it.
- Secrets come from the environment and are never committed or logged.
- A bug fix starts with a failing test.

## Web (Astro)

- TypeScript extends `astro/tsconfigs/strict`. No `any`.
- `.astro` components by default. Client JS only for interaction, loaded with `client:idle` or `client:visible`.
- Prerender static pages. Render public profiles on request.
- One typed module makes all API calls and handles loading, empty and error states.
- Never pass user content to `set:html`.
- Semantic HTML, keyboard access, visible focus, `alt` on images.
- Design tokens live in one CSS file. Components never use raw values.

## API (Rust)

- Handlers parse, call a function and map the result. Logic lives outside them.
- One error type implements `IntoResponse`. Clients never see internal errors.
- No `unwrap` or `expect` outside tests and startup. Deny `clippy::unwrap_used` and `clippy::expect_used`.
- No `unsafe`.
- Parse input into typed values at the boundary and limit body size.
- Never block the async runtime; use `spawn_blocking` for password hashing and other heavy work.
- Parameterized queries only. Schema changes are migrations.
- Test routes through the router, including the failure cases.

## Security

- Link URLs allow only `http`, `https` and `mailto`.
- User links render with `rel="noopener noreferrer nofollow ugc"`.
- Every write checks that the signed-in user owns the record.
- Passwords use argon2. Session cookies are `HttpOnly`, `Secure` and `SameSite=Lax`.
- Rate limit sign-in and sign-up.
- Usernames cannot collide with app routes.
