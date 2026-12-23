# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep the store's backend fields free of a `.catch` default** — the dependencies' `enabled` reads them, so a default would list LND or Bitcoin before the user chose either.
- **Keep `ssl: false` on bitcoind's RPC bridge lookup and no `ssl` on LND's gRPC lookup** — LND's gRPC publishes only a TLS address, which `ssl: false` resolves to `null`.
- **Keep `main` throwing when a backend address or the cookie doesn't resolve** — a gateway started against a half-configured backend is worse than one that refuses.
