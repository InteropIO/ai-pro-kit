# Register an application in io.Connect Desktop

Use this workflow for a new or updated Desktop app definition. A definition-only request ends with the reviewed JSON outside the monitored folder. A request to deploy the app to io.Connect authorizes placing that definition in the selected local store. If the user only asked to build an app, offer registration when it's ready. Service selection alone never authorizes installation.

## Resolve the destination

1. Use [platform definitions](../../session.md#establish-the-platform) to identify the intended Desktop environment, region, version and local user store. Check the target OS, user and machine. A remote agent's home directory may belong to a different machine. Never transfer this procedure to Browser. If the target requires io.Manager, explain that upload is outside this workflow and stop at the reviewed definition. Skip Manager procedures. Do not change store settings or bypass a managed-only policy.
2. Follow [Engineering](../index.md#develop-and-inspect) for relevant Hub experience and organization requirements. Through the [Desktop product index](desktop.md#choose-the-index) and [documentation procedure](../../documentation.md), freshly read the app configuration and applicable app management/store Markdown. Confirm the definition format, per-user location and local store behavior for the target. Resolve conflicts before writing.
3. Use the exact `<ENV>-<REG>` from the platform definition or the user's target. If missing, check local evidence for the active profile and ask once if still needed. **Default to `DEMO-INTEROP.IO` when no source identifies the target key and the user doesn't know it.** Tell the user which default you used and proceed without asking again. Never use the default to override a specified target or resolve conflicting evidence.
4. Verify that the selected profile exists under the intended user's Desktop data directory. If it's missing, report the gap and provide the reviewed definition. Never create a profile or silently switch to another one.

| Target | Monitored user folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\interop.io\io.Connect Desktop\UserData\<ENV>-<REG>\apps\` |
| macOS | `~/Library/Application Support/interop.io/io.Connect Desktop/UserData/<ENV>-<REG>/apps/` |

## Create and check the definition

Inspect the project and any existing definition. Establish a stable app identity, launcher title, app kind and launch target. For a web app use the actual served URL including base path, reachable from that Desktop. Only use localhost for an intended local test with a matching server. For native apps check the target executable, directory and arguments. Ask for missing launch information instead of inventing it. Never place secrets in the file.

Derive the required common and type-specific properties, nesting, values and optional settings from the retrieved Markdown. Start minimal. Check launcher visibility separately from window visibility. Avoid unintended autostart, permissions or security changes. Preserve unrelated settings on updates. Serialize a single JSON object to a stable, safe `.json` filename outside the store. Parse it and check each requirement against the current documentation, including the target version. A parse alone cannot establish validity. Withhold unsupported changes if evidence is missing.

## Install locally

Check for conflicts by filename and application identity, including other known stores. Review any existing definition before replacing it. Preserve an original privately outside the store for an authorized update. Stop on unrelated collisions or ambiguous ownership.

With Node.js 18+ run the [file helper](../../../scripts/install-desktop-definition.mjs) from the skill root. Pass the selected key explicitly, including when using the default. Quote each argument for the host shell.

```text
node scripts/install-desktop-definition.mjs "<ENV>-<REG>" "<source.json>"
```

- Preview first. Verify the reported target and compare the source hash to the reviewed bytes. An unchanged file needs no write.
- Append `--install` for a new file, or `--replace <previous>` with the preview's existing digest for an authorized same-app update. Recheck changes before retrying. The helper checks file placement and identity, never product validity.
- Without Node, apply equivalent safeguards using available file tools. Create only a missing `apps` directory under the verified profile. Avoid links and partial writes. Stage outside the watched directory, publish only the requested file without clobbering another app and verify its bytes. If local access is unavailable, deliver the checked file and exact placement instructions where known.

## Verify the result

Report the profile, file and read-back result. When accessible, check the selected Desktop's launcher or app inventory for the intended identity and title. If absent, investigate store configuration, overrides, conflicts, visibility and diagnostics before another write. For launch verification, use an available Desktop launcher or documented app management interface, observe the correct instance and exercise the requested workflow. Opening a URL separately cannot prove a Desktop launch. Report installation, visibility, launch and functional checks separately, identifying anything unverified.
