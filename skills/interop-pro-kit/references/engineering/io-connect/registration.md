# Register an app in io.Connect Desktop

**Follow these steps yourself. Use direct file and text editing tools. Never generate, run or ask the user to run a deployment script.** Desktop looks for app definitions in the selected user's environment. The right file in the right folder makes the app available there for discovery and launch. Hosting a web app is separate.

A request to deploy to io.Connect or “my system” in this context includes placing the definition. For a definition-only request, deliver the checked JSON outside the monitored folder and stop. A build alone doesn't authorize registration.

## 1. Find the user's target

1. Read the [platform definitions](../../session.md#establish-the-platform) from the session config and any connected Governance Repository. Identify the intended Desktop, user, machine and operating system. Only use the local route for Desktop. If the target is Browser or requires io.Manager, explain that this workflow cannot deploy there. Never switch environments to get around that restriction.
2. Follow [Engineering](../index.md#develop-and-inspect) for applicable organization requirements and Hub experience. Follow the [documentation procedure](../../documentation.md) from the [Desktop product index](desktop.md#choose-the-index). Read the current application configuration and relevant store guidance for the target version before deciding on fields or placement.
3. Use the environment and region key from the platform definition or the user's explicit target. Resolve conflicting information before editing. If the key is missing, check available local context and ask only if needed. **Use `DEMO-INTEROP.IO` by default if nothing identifies the key and the user doesn't know it.** Tell them you used the default and proceed without asking again.
4. Substitute the actual key for `<ENV>-<REG>` below. Open the folder on the user's Desktop machine under their account. An agent's remote workspace may be on another computer.

| System | Folder for application definitions |
| --- | --- |
| Windows | `%LOCALAPPDATA%\interop.io\io.Connect Desktop\UserData\<ENV>-<REG>\apps\` |
| macOS | `~/Library/Application Support/interop.io/io.Connect Desktop/UserData/<ENV>-<REG>/apps/` |

On Windows, expand `%LOCALAPPDATA%` for that user. On macOS, `~` means their home folder. If the folder is missing, check the machine, account and key. Create the needed folder for the established target if possible.

## 2. Create or edit the definition

1. Inspect the project and the target folder. Identify the app by its definition, even if its filename differs from the project name. If the intended file is unclear, resolve that before making changes.
2. Establish the app identity, launcher title, kind and launch location. For web apps use the actual URL accessible from Desktop, including the base path. For native apps check the executable and arguments. Use the latest applicable Markdown to check required fields, nesting and visibility. Keep credentials out of definitions.
3. **Existing app — edit its file in place.** Open it, change only the requested values, and save the same file. Preserve its name, location and unrelated settings. Never delete, rename, replace or recreate it, paste over the entire file, or add a second definition. If it already matches, leave it alone.
4. **New app — create one JSON file** in the selected folder with a descriptive, unused `.json` filename. Leave other apps untouched.
5. Reopen the saved file. Check JSON syntax, the documented requirements, the intended changes and preservation of other settings. Report the file path and changes, then stop. If access prevents any step, follow the instructions below.

## If you can't save the change

Explain the block in everyday language. For example, “I couldn't save the change because I don't have permission to edit this folder. Here's how you can finish adding Pricing Board.” Say what was saved, if anything. For a remote workspace, explain that you can't reach their computer.

Give a short numbered list using **only their operating system and the applicable action**. Supply the folder path with the key filled in, the filename and app title. For a new app, provide a ready-to-save JSON file in an accessible location. For an update, show exactly which value to find and what to change it to. If you couldn't read the existing file, ask for the relevant non-sensitive portion before giving exact edits.

1. Open the destination folder.
   - On **Windows**, press **Windows + E** to open File Explorer. Click the address bar, paste the supplied folder path and press **Enter**.
   - On **macOS**, open Finder and press **Shift + Command + G**. Paste the supplied folder path and press **Return**.
2. Choose one action.
   - **New app** — Save the provided file into that folder, keeping the `.json` ending. If asked to replace a file, cancel and check for an existing definition.
   - **Existing app** — Open the original file with **Notepad** on Windows or **TextEdit** on macOS as plain text. Make only the indicated edits. Save with **Ctrl + S** on Windows or **Command + S** on macOS. Cancel any request to save a new copy.
3. Invite the user to check the result in io.Connect Desktop themselves. If the folder can't be opened or saving is still blocked, give the user a short message to forward to their support team with the app title, folder and requested change.
