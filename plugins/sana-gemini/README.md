# Sana from Workday — Gemini plugin

Use Sana in Gemini to get answers and take action in Workday without switching tools. Employees can
check a time-off balance and submit a request in the same conversation, review pay information, find
a policy answer, file an expense, or review and approve supported transactions.

HR and finance self-service are available today. As admins enable more Workday agents and skills,
employees can handle broader and more complex work through the same plugin.

Sana uses only the Workday information each person is allowed to see. The same permissions, approval
chains, and business rules apply to every answer and action. When a task requires several agents or
tools, Sana coordinates them while the employee stays in Gemini.

Your organization must have an active Workday Universal Main Subscription Agreement (UMSA) subject
to applicable Product Terms and the relevant Workday agents configured in the Agent Management Hub.
Available capabilities depend on your organization’s entitlements and configuration. Check Workday
Community for details.

## Connector URL

The connector is declared in `.mcp.json` at the plugin root. Its `url` is
`https://sana.we.myworkday.com/<tenant>/mcp`. `<tenant>` is a placeholder, not a real value. Every
Workday tenant has its own MCP URL, so your admin enters their own tenant's URL and OAuth client
when setting up the connector. Gemini does not call the literal placeholder string at runtime.

## Setup

See the [Gemini setup guide](https://github.com/Workday/everywhere/blob/main/docs/gemini.md) for the
admin steps and troubleshooting.
