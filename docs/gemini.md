# Sana from Workday — Gemini plugin

Use Sana in Gemini to get answers and take action in Workday. Each person signs in with their own
Workday account, so the same permissions, approval chains, and business rules apply to every answer
and action.

## Two parts: the plugin and the connection

Sana in Gemini has two parts. You need both, and you set each one up separately.

1. **The plugin** is the instructions that tell Gemini when and how to use Workday. Workday supplies
   it, and it is the same for every customer. It cannot reach Workday by itself.
2. **The connection** is what signs people in and talks to Workday. Your Gemini admin creates it
   with your tenant's details.

Set up the connection first. The plugin then uses whichever Workday connection is turned on for the
person asking. Nothing else links the two, so you can update or replace either part without changing
the other.

Routing, ESS, and response-formatting skills are not in this package. They come from the Workday
Agent Gateway at runtime, through the connection.

## Before you start

- An active Workday UMSA, with the Sana agent available in Agent Management Hub.
- A Workday admin who can register the agent and generate its client credentials.
- A Gemini admin who can add MCP connections and plugins.
- The Workday MCP URL and your tenant alias, from your Workday setup materials.

## Set up

Setup has three parts. Parts 1 and 2 create the connection. Part 3 adds the plugin.

### 1. Workday admin: turn on the agent

1. In **Agent Management Hub**, register the Sana agent.
2. On the agent's **Credentials** tab, set the Redirect URI your Workday setup materials give, and
   turn on PKCE.
3. Generate a client secret. Copy it and the client ID. Workday shows the secret only once.
4. Configure the agent's skills and who it is available to, then activate it.
5. Pass the client ID and secret to your Gemini admin through a secure channel.

### 2. Gemini admin: create the Workday connection

1. In Gemini, add a new MCP connection and give it a plain name such as `Sana from Workday`. People
   see this name in approval prompts.
2. Enter the Workday MCP URL as the server URL, and leave authentication as OAuth.
3. Enter the client ID and secret from part 1.
4. Enter your tenant alias and sign in to Workday to confirm it works.
5. Share the connection with the people who should use it.

The plugin's `.mcp.json` holds only the URL pattern, `https://sana.we.myworkday.com/<tenant>/mcp`,
and no credentials. `<tenant>` is a placeholder. The connection supplies your real URL and the
credentials. If you need to change the client ID or secret, update the connection. The plugin does
not need to change.

### 3. Gemini admin: add the plugin

Add the Sana from Workday plugin from the repository, then share it with the same people as the
connection.

## Using it

1. Install **Sana from Workday**.
2. The first time, connect, enter your tenant alias, and sign in to Workday.
3. Ask a question, for example "What are our company holidays?"

## Troubleshooting

| What you see                                | What to do                                                                  |
| ------------------------------------------- | --------------------------------------------------------------------------- |
| "The connection is unavailable" or no tools | Check the connection shows as connected, then ask again.                    |
| Sign-in fails with a redirect URI error     | Check the Redirect URI on the agent's **Credentials** tab in Workday.       |
| Sign-in fails with an invalid client error  | The client ID or secret is wrong or was regenerated. Update the connection. |
| Signed in, but no tools                     | Check the agent is active and available to that person in Workday.          |
| Access denied on one question               | The person lacks that permission in Workday. Sana follows Workday security. |

## Release

Gemini reads the plugin from this repository at a pinned tag or commit, so there is no archive to
build. The plugin lives in `plugins/sana-gemini`. Bump `version` in its `.gemini-plugin/plugin.json`
and add a `CHANGELOG.md` entry for every change. The skills are copies, and a test keeps them
identical to the ones in `plugins/sana`.
