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

## API (Go)

- Standard library first. Add a module only when the standard library cannot do the job.
- Handlers parse, call a function and map the result. Logic lives outside them.
- One error type maps to status and code. Clients never see internal errors.
- Return errors; no `panic` or `log.Fatal` outside `main` and tests.
- `gofmt` and `go vet` are clean.
- Parse input into typed values at the boundary and limit body size with `http.MaxBytesReader`.
- Set server timeouts. Pass `context.Context` through anything that does I/O.
- Parameterized queries only. Schema changes are migrations.
- Test routes through the router with `httptest`, including the failure cases.

## Security

- Link URLs allow only `http`, `https` and `mailto`.
- User links render with `rel="noopener noreferrer nofollow ugc"`.
- Every write checks that the signed-in user owns the record.
- Passwords use argon2. Session cookies are `HttpOnly`, `Secure` and `SameSite=Lax`.
- Rate limit sign-in and sign-up.
- Usernames cannot collide with app routes.
