.DEFAULT_GOAL := check
.PHONY: check check-web check-api check-factory dev dev-web dev-api factory

WEB_PORT ?= 8082
API_PORT ?= 8083

# Page on http://127.0.0.1:$(WEB_PORT)/domakonda, API on $(API_PORT). Ctrl-C stops both.
# Run a worktree beside main with: make dev WEB_PORT=9082 API_PORT=9083
dev:
	cd web && bun install --frozen-lockfile
	cd api && go build ./...
	$(MAKE) -j2 dev-api dev-web

dev-web:
	cd web && API_URL=http://127.0.0.1:$(API_PORT) bunx astro dev --port $(WEB_PORT)

dev-api:
	cd api && API_ADDR=127.0.0.1:$(API_PORT) go run .

check: check-api check-web check-factory

check-web:
	cd web && bun install --frozen-lockfile
	cd web && bunx astro check
	cd web && bun run build
	cd web && bun test

check-api:
	cd api && test -z "$$(gofmt -l .)" || (gofmt -l . && exit 1)
	cd api && go vet ./...
	cd api && go test ./...

check-factory:
	cd factory && bun test

# Factory dashboard on http://127.0.0.1:8084/dashboard.html, this machine only.
factory:
	cd factory && python -m http.server 8084 --bind 127.0.0.1
