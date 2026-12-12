# AGENTS.md

A link-in-bio app.

- `web/`: Astro. Bun installs, builds and serves it. No API routes here.
- `api/`: Go (standard library `net/http`). All data, auth and business logic.
- `factory/` and `.claude/`: the software factory (`spec/05-factory.md`). `/factory` runs a feature through spec, build, four reviews and a risk decision.

## Commands

Use `bun` and `bunx`, never npm, pnpm or yarn.

`make check` at the root runs these for each folder that exists:

- `web/`: `bunx astro check`, `bun run build`, `bun test`
- `api/`: `gofmt -l .` (must print nothing), `go vet ./...`, `go test ./...`
- `factory/`: `bun test`, which keeps the agent files, `SKILL.md`, `.gitignore` and the dashboard consistent with the spec

`make dev` runs both: the page at `http://127.0.0.1:8082/domakonda`, the API on 8083. `WEB_PORT` and `API_PORT` change those ports.
`make factory` serves the factory dashboard at `http://127.0.0.1:8084/dashboard.html`.
`API_ADDR` sets where the API listens, and `API_URL` tells `web/` where to find it.

Done means `make check` passes with no warnings and you ran the changed page or route.

## Read before writing

- `coding_standard.md`: any code.
- `design.md`: any UI.
