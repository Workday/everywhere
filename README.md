# Workday Everywhere — Claude Code plugin marketplace

This repository hosts the `workday` Claude Code plugin marketplace and its single listing, **Sana
from Workday**, powered by Sana — Workday's trusted AI.

The plugin connects to the Workday Agent Gateway over HTTP MCP. The gateway supplies every tool at
runtime. The plugin bundles `workday` for every Workday question, `workday-tools-only` when the
session cannot read gateway resources, and `workday-agent-dialogue` after routing selects an agent.
`workday-onboard` and `using-workday-design` build the welcome card.

## Install

In Claude on the web, Desktop, or Cowork, an organization Owner adds [**Sana from
Workday**][listing] from the plugin directory. In Claude Code:

```text
/plugin marketplace add Workday/everywhere
/plugin install sana@workday
```

The connector needs your Workday tenant's MCP URL and an OAuth client (ID and secret), entered once
by an organization Owner — the gateway does not support automatic client registration. Members then
sign in with their own Workday account.

Setup, connection, and troubleshooting steps live in the host guides:
[`docs/claude-setup.md`](docs/claude-setup.md) for Claude and
[`docs/chatgpt-setup.md`](docs/chatgpt-setup.md) for ChatGPT. The plugin's README,
[`plugins/sana/`](plugins/sana/README.md), is the listing copy and holds no setup steps.

### Migrating from `everywhere`

The `everywhere` plugin is now **Sana from Workday**. On Claude Code v2.1.193 or later, the
marketplace carries your `everywhere@workday` install and its settings over to `sana@workday`.
Claude Code then needs the new plugin fetched once:

```text
/plugin marketplace update workday
/plugin install sana@workday
```

On older Claude Code versions, uninstall `everywhere@workday` and install `sana@workday`.

## Looking for the SDK?

The `@workday/everywhere` SDK and its `everywhere` CLI — for building Workday Everywhere plugins
that run inside Workday — no longer live on `main`. They moved, with their full history, to the
[`sdk`](https://github.com/Workday/everywhere/tree/sdk) branch:

```sh
git switch sdk
```

The published package on npm is unchanged; releases from that branch are currently paused.

> **Naming note:** "plugin" means two different things across these branches. On `main` it is a
> _Claude Code plugin_. On `sdk` it is a _Workday Everywhere plugin_ — a React app that runs inside
> Workday. They are unrelated formats.

## Repository layout

| Path                           | Contents                                                     |
| ------------------------------ | ------------------------------------------------------------ |
| `.claude-plugin/`              | Claude's marketplace catalog: which plugins this repo offers |
| `plugins/sana/`                | The Sana plugin for Claude and ChatGPT                       |
| `plugins/sana/.claude-plugin/` | The plugin's one manifest, read by both hosts                |
| `plugins/sana-gemini/`         | The Sana plugin for Gemini, with its own manifest and skills |
| `docs/`                        | Host setup guides, kept outside the plugins                  |
| `tests/claude-plugin/`         | Manifest validation tests                                    |

**One manifest for two hosts.** `plugins/sana/.claude-plugin/plugin.json` is the plugin's only
manifest. Claude reads it at that path. ChatGPT accepts a Claude-compatible manifest, so it loads
the same file and takes its directory listing from the `interface` block, which Claude ignores. The
`.claude-plugin/` folder at the repo root is a different thing: it is Claude's marketplace catalog,
which says where the plugin is. ChatGPT installs from a zip built by `just bundle-chatgpt`; see
`docs/chatgpt-setup.md`.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md). In short:

```sh
just setup   # install dependencies
just check   # format check and typecheck
just test    # validate the manifests
```

## License

[Apache-2.0](LICENSE)

[listing]:
  https://claude.ai/plugins/id/4b80ba1c-a069-4887-90a1-c110b2297063%40anthropic-plugin-directory
