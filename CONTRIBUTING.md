# Contributing to the Workday plugin marketplace

Thank you for your interest in contributing! At this time, **we are not accepting pull requests from
external forks.** Contributions are limited to Workday employees and authorized collaborators with
direct access to this repository.

If you've found a bug or have a feature request, please
[open an issue](https://github.com/Workday/everywhere/issues).

> Changes to the `@workday/everywhere` SDK and CLI belong on the
> [`sdk`](https://github.com/Workday/everywhere/tree/sdk) branch, which carries its own toolchain
> and its own copy of this guide.

## Development Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [just](https://github.com/casey/just) command runner
- [jq](https://jqlang.github.io/jq/) and `zip` — only for the `just bundle` commands

### Getting Started

```sh
git clone git@github.com:Workday/everywhere.git
cd everywhere
just setup
```

### Development Workflow

| Command               | Description                                               |
| --------------------- | --------------------------------------------------------- |
| `just setup`          | Install dependencies                                      |
| `just check`          | Format check and typecheck                                |
| `just test`           | Check the connector policy rules                          |
| `just tidy`           | Format source files                                       |
| `just bundle`         | Zip the plugin for both hosts                             |
| `just bundle-claude`  | Zip the Sana plugin for Cowork's upload flow              |
| `just bundle-chatgpt` | Zip the Sana plugin for ChatGPT's "Upload plugin archive" |

This branch holds no application code — the plugin is JSON manifests, documentation, and a routing
skill. Schema validity is checked when a plugin is submitted, so `just test` covers the bundled
skill and policy rules a schema check cannot see. The plugin must declare one HTTP connector with an
empty `url` (an Owner enters the tenant's URL through the connector listing), declare no
`userConfig`, and commit no local command, custom headers, or OAuth client material. Tests also
ensure the marketplace lists only Sana from Workday and migrates existing `everywhere` installs to
`sana`.

The Gemini plugin lives in `plugins/sana-gemini` with its own manifest, `.mcp.json` and version. Its
skills are copies of the ones in `plugins/sana`, minus the onboard card, and a test keeps them
identical. When you change a shared skill, copy the change to both places.

### Testing a plugin change locally

Point a local marketplace at your checkout, then install from it:

```text
/plugin marketplace add /path/to/everywhere
/plugin install sana@workday
```

### Releasing a plugin change

Bump `version` in `plugins/sana/.claude-plugin/plugin.json` when you change the plugin. Claude and
ChatGPT both read that manifest and cache by version, so an unchanged version will not be picked up.
ChatGPT takes its directory listing from the manifest's `interface` block, which Claude ignores.

The top-level `description` is the whole Overview of Claude's directory listing, and its first line
is the search card. Claude rejects a description over 500 characters and shows Markdown links as raw
text, so write any URL out in full. `plugins/sana/README.md` holds the full listing body and appears
in the listing's Files tab. `interface.longDescription` is ChatGPT's own text and ends with a
sentence linking ChatGPT's Beta access form. When the ChatGPT Beta ends, drop that sentence.

### Commit Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <description>
```

Types: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style`, `perf`

### Branch Naming

```
<type>/<change-slug>
```

Examples: `feat/email-notifications`, `fix/sidebar-delete-width`, `chore/update-deps`

### Test-Driven Development

We follow TDD for all implementation work. Tests are written first in a behavior-driven style using
`describe`/`it` blocks with one expectation per test case. See [AGENTS.md](AGENTS.md) for the full
protocol.
