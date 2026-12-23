# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't derive `APP_MEMPOOL_EXTERNAL_URL` from Mempool's bridge address or fold it into the `/api` lookup's `.const()`.** It backs links opened in the user's browser, so it must be browser-reachable, and on its own `.const()` a Mempool update does not restart this service.
