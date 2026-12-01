# Sana from Workday — Claude plugin

Use Sana in Claude to get answers and take action in Workday. Each person signs in with their own
Workday account, so the same permissions, approval chains, and business rules apply to every answer
and action.

## Two parts: the plugin and the connection

Sana in Claude has two parts. Claude's plugin directory installs both together.

1. **The plugin** is the instructions that tell Claude when and how to use Workday. Workday supplies
   it, and it is the same for every customer. It cannot reach Workday by itself.
2. **The connection** is what signs people in and talks to Workday. Your Claude Owner sets it up
   once with your tenant's details.

## Before you start

- An active Workday UMSA, with the Sana for Claude agent available in Agent Management Hub.
- Access to the Beta. Workday approves each organization, and [the plugin's page in Claude][listing]
  has the request form.
- A Workday admin who can configure the agent and generate its client credentials.
- A Claude organization Owner who can add plugins and connectors.
- The Workday MCP URL for your tenant and the Redirect URI, from your Workday setup materials.

## Set up

Setup has two parts, each done once. Part 1 creates the client ID and secret in Workday. Part 2 adds
the plugin and the connection in Claude.

### 1. Workday admin: turn on the agent

1. In **Agent Management Hub**, open **Sana for Claude**. If it is listed as unregistered, register
   it first.
2. In the agent's credentials, set the Redirect URI your Workday setup materials give. Turn on PKCE
   if the option is there.
3. Generate a client secret. Copy it and the client ID. Workday shows the secret only once.
4. Configure the agent's skills and who it is available to, then activate it.
5. Pass the client ID and secret to your Claude Owner through a secure channel. Paste them as plain
   text, because added formatting makes sign-in fail.

### 2. Claude Owner: add Sana from Workday

1. Open [Sana from Workday][listing] in Claude's plugin directory.
2. During the Beta, the page shows **Request access** until your organization is approved. Select it
   and complete the form. Workday emails you when you are approved, and the button changes to **Add
   to Claude**.
3. Select **Add to Claude**, then **Add for your team**.
4. Enter the Workday MCP URL as the server URL, and the OAuth client ID and secret.
5. Select **Connect** and sign in to Workday to confirm it works.

### Claude Code

Claude Code uses the connectors from your Claude account. Sign in to Claude Code with that account,
and `/mcp` lists them, marked as coming from claude.ai. Then add the plugin:

```text
/plugin marketplace add Workday/everywhere
/plugin install sana@workday
```

Do not add the Workday MCP URL with `claude mcp add`. Workday does not accept sign-in from a
connection added that way.

## Using it

1. Open [Sana from Workday][listing] in Claude's plugin directory.
2. Select **Add to Claude** if the plugin is not added yet.
3. Under **Connectors**, select **Connect** next to Sana from Workday.
4. Sign in to Workday in the browser. Enter your tenant alias if the sign-in page asks for it.
5. Ask a Workday question, for example `What are our company holidays?`

## Troubleshooting

| What you see                                    | What to do                                                                    |
| ----------------------------------------------- | ----------------------------------------------------------------------------- |
| **Connect** is unavailable                      | Your Claude Owner has not added the connection yet. They do it in part 2.     |
| No Workday tools, or `401 Unauthorized`         | Connect and sign in again.                                                    |
| `Automatic client registration isn't supported` | The connection has no OAuth client ID. Your Claude Owner enters it in part 2. |
| Sign-in fails with a redirect URI error         | Check the Redirect URI on the agent's credentials in Workday.                 |
| Sign-in fails with an invalid client error      | The client ID or secret is wrong or was regenerated. Enter the current pair.  |
| Sign-in is refused from `claude mcp add`        | Not supported. Use the connection from your Claude account instead.           |
| Signed in, but no tools                         | Check the agent is active and available to that person in Workday.            |
| Duplicate Workday tools                         | Another Workday plugin is enabled alongside this one. Turn one off.           |
| Access denied on one question                   | The person lacks that permission in Workday. Sana follows Workday security.   |

[listing]:
  https://claude.ai/plugins/id/4b80ba1c-a069-4887-90a1-c110b2297063%40anthropic-plugin-directory
