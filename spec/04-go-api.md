# Spec 04: API in Go

Rewrite `api/` from Rust (axum, tokio) to Go with the standard library only. The HTTP contract does not change, so `web/` does not change.

Status: draft on 2026-12-12.

## Scope

In: `api/` source, its tests, the `Makefile` targets, and the API sections of `AGENTS.md` and `coding_standard.md`.

Out: new routes, a database, auth, any change to the JSON shape or the fixture format.

## Design

- Module `github.com/Domakonda/link-to-bio/api`, Go 1.25 or later, no third-party dependencies.
- `main.go`: reads `API_ADDR` (default `127.0.0.1:8083`), logs the address and serves with `http.Server` and set read, write and idle timeouts.
- `profile.go`: the `Profile`, `Group` and `Link` structs with JSON tags, the content from spec 02, and `find(username) (*Profile, bool)`. `description` and `price_usd` are pointers, so `nil` encodes as `null`.
- `routes.go`: `newRouter()` returns an `http.Handler` built on `http.ServeMux` with the pattern `GET /api/profiles/{username}`. The handler calls `find` and writes JSON. One `apiError` type maps to status and code; clients never see internal errors.
- Unknown paths return 404, and other methods on the route return 405, from `ServeMux`.
- The fixture stays at `api/tests/fixtures/profile.json`, because `web/` tests import it.

## Commands

| Rust | Go |
| --- | --- |
| `cargo fmt --check` | `gofmt -l .` prints nothing |
| `cargo clippy -- -D warnings` | `go vet ./...` |
| `cargo test` | `go test ./...` |
| `cargo run` | `go run .` |

## Testing criteria

All through `newRouter()` with `httptest`:

- [ ] A1. `GET /api/profiles/domakonda` returns 200, `Content-Type: application/json`, and JSON equal to the fixture.
- [ ] A2 to A4. As in spec 02.
- [ ] A5. An unknown username returns 404 with `{"error":"profile_not_found"}`.
- [ ] A6. `POST /api/profiles/domakonda` returns 405.
- [ ] `gofmt`, `go vet` and `go test` pass with no output or warnings.
- [ ] `bun test` in `web/` still passes against the same fixture, and the running page loads from the Go API.
