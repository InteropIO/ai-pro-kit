# Interop Kit Config

> Example only. The organization, addresses and credentials below are fictional.
> Your pilot file contains a readable password. Keep it private and out of shared folders and source control.

## Organization and project

- **Organization** — Northstar Capital
- **Project** — Equities Workspace
- **Environment** — User acceptance testing (UAT)
- **Project contact** — Workspace Support at workspace-support@northstar.example

The equities team is testing how its research and pricing apps share the selected instrument. If you’re working on a different project or need help signing in, contact Workspace Support for the right file.

## Platform definitions

The equities team develops against io.Connect Browser. In development, the team maintains its own app list. In UAT, the same apps run in io.Connect Desktop. Workspace Support manages the UAT app list through io.Manager and requires a review before each release. io.Insights is planned for UAT next quarter.

For individual testing, UAT also monitors local user app definitions on Windows and macOS. The Desktop environment and region key is `UAT-NORTHSTAR.EU`. Use the UAT hosting address for the app. A local test registration does not publish to the shared list.

## Services

### Interop Governance Repository

This service holds the team's shared data definitions and rules for how the apps work together.

- **Server URL** — https://governance.example
- **Authentication** — HTTP Basic
- **Username** — ``
- **Password** — ``

