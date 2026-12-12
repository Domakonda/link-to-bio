.DEFAULT_GOAL := check
.PHONY: check check-web check-api dev dev-web dev-api

# Page on http://127.0.0.1:8082/domakonda, API on 8083. Ctrl-C stops both.
dev:
	cd web && bun install --frozen-lockfile
	cd api && go build ./...
	$(MAKE) -j2 dev-api dev-web

dev-web:
	cd web && bun run dev

dev-api:
	cd api && go run .

check: check-api check-web

check-web:
	cd web && bun install --frozen-lockfile
	cd web && bunx astro check
	cd web && bun run build
	cd web && bun test

check-api:
	cd api && test -z "$$(gofmt -l .)" || (gofmt -l . && exit 1)
	cd api && go vet ./...
	cd api && go test ./...
