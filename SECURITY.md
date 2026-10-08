# Security

Report suspected vulnerabilities privately using
[GitHub security advisories](https://github.com/arc-panel-oss/arcpanel-sdk/security/advisories/new).
Do not attach access keys, authorization headers or customer data to reports.

Use HTTPS and pass a custom CA for a self-signed panel. Certificate validation
is enabled by default. Give integrations the narrowest access-key permission
set they need. The SDK does not read credential files or environment variables.

Version 0.x is pre-release software and supports ArcPanel 2.0.0 or later.
