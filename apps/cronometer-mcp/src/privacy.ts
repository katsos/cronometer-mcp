export const PRIVACY_TEXT = `Privacy

This is an independently hosted copy of the open source Cronometer MCP server.
It is not affiliated with Cronometer or run by cronometer-mcp.dev.

Sign-in
- Your password and one-time code are sent to Cronometer once and never stored.
- Your username and Cronometer sessions are stored encrypted with your connection
  so that your assistant can keep working.
- A one-way hash of your Cronometer user ID is stored to find your connection and
  to tell first-time sign-ins from returning ones.

Your data
- Diary, nutrition and health data pass through to your assistant and are not saved.

Usage statistics
- For each sign-in and tool call, the server counts the assistant used, the tool
  name, whether it worked and how long it took, under a random-looking ID.
- Names, emails, IP addresses, what you asked for and your diary are not recorded
  in these statistics.

The server runs on Cloudflare, which processes requests on its behalf.
To stop, disconnect the server in your assistant.
`;
