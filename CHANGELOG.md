# Changelog

## 1.0.23 (2026-12-23)

- After an upload with no token, the message names the day with its month
  first ("The link works until December 13").
- Bundles `@shipstatic/mcp` 3.0.1.

## 1.0.22 (2026-12-17)

- The built-in MCP server speaks the newest MCP version (2026-07-28) as well
  as the earlier ones, so agent mode works whichever one VS Code uses.
- Bundles `@shipstatic/mcp` 3.0.0.

## 1.0.21 (2026-12-10)

- After an upload with no token, the message names the day your link works
  until ("The link works until 13 December"). The day is the same wherever
  you are.
- Bundles `@shipstatic/mcp` 2.13.0.

## 1.0.20 (2026-12-04)

- After an upload, the button that copies your link says **Copy link**.

## 1.0.19 (2026-12-04)

- Upload your HTML and get a link to share: the commands are now
  **ShipStatic: Upload Deployment** and **ShipStatic: Upload Deployment with
  Password**, and the messages talk about uploading and your link. Keybindings keep working: the
  command ids are unchanged.
- Bundles `@shipstatic/mcp` 2.12.3, whose upload tool is titled **Upload Deployment**.

## 1.0.18 (2026-11-30)

- The extension's page is titled **Ship by ShipStatic**, to match its name.

## 1.0.17 (2026-11-30)

- The extension is now called **Ship** in the Extensions view, after our CLI
  and SDK. Search **Ship** or **ShipStatic** to find it.

## 1.0.16 (2026-11-30)

- ShipStatic for VS Code has a new ID: `shipstatic.ship-vscode`. Find it by
  searching **ShipStatic** in the Extensions view, or run
  `ext install shipstatic.ship-vscode`. If you have the older
  `shipstatic.shipstatic` installed, install this one, then run
  **ShipStatic: Set Token** again if you had saved a token. Your commands stay
  the same.
- The same contents as 1.0.14.

## 1.0.15 (2026-11-30)

- Published on Open VSX only, as `shipstatic.ship-vscode`.

## 1.0.14 (2026-11-30)

- Published on Open VSX only, as `shipstatic.ship`.
- Bundles `@shipstatic/mcp` 2.11.0 on `@shipstatic/ship` 3.12.1 and
  `@shipstatic/types` 3.20.0. When you cancel an upload in agent mode, it
  stops. The agent's upload takes a full folder path, Windows paths included.

## 1.0.13 (2026-11-20)

- Bundles `@shipstatic/mcp` 2.9.1 on `@shipstatic/ship` 3.12.0 and
  `@shipstatic/types` 3.19.0. If a file is replaced while a deploy is reading
  it, the deploy stops and names the file. A deploy that fails is no longer
  sent a second time on its own, so a lost reply can't leave you with two
  sites. A request whose answer stalls part-way now times out. No change to
  the extension's own commands.

## 1.0.12 (2026-11-19)

- Bundles `@shipstatic/mcp` 2.9.0 on `@shipstatic/ship` 3.11.0 and
  `@shipstatic/types` 3.18.0. A deploy no longer holds your files in memory.
  A link inside the folder is never followed: one that would be published is
  refused by name. Junk files next to your site no longer stop a deploy. A
  file with a name that's too long, or one that can't be read, is named in
  the error instead of being left out. No change to the extension's own
  commands.

## 1.0.11 (2026-11-09)

- Bundles `@shipstatic/mcp` 2.8.3 on `@shipstatic/ship` 3.10.3 and
  `@shipstatic/types` 3.17.0: a file path in a deployment can be at most 996
  bytes, and a longer one is refused before anything is sent, in the same
  words the platform uses. No change to the extension's own commands.

## 1.0.10 (2026-11-03)

- Bundles `@shipstatic/mcp` 2.8.2 on `@shipstatic/ship` 3.10.2 and
  `@shipstatic/types` 3.16.0: a custom domain must be a simple subdomain, a
  name under a wildcard DNS record is refused, and a domain whose DNS is not
  right reads as invalid. No change to the extension's own commands.

## 1.0.4 (2026-09-20)

- Bundles `@shipstatic/mcp` 2.0.0: a domain's `status` is now the one word
  saying what it needs from you (`live`, `unlinked`, `unverified`, `paused`)
  rather than a DNS state, and the DNS fact moved to `verification` beside it.
  An agent reading a domain gets the answer directly instead of working it out
  from the other fields. No functional change to the extension's own commands.

## 1.0.3 (2026-09-13)

- Bundles `@shipstatic/mcp` 1.11.0: every tool's annotations come from one
  registry row per tool, so reads are closed-world, a replace is destructive
  and only the two deletes promise a free retry; descriptions describe the
  tool rather than instruct the model; `whoami` returns exactly the email,
  name, plan, usage and caps its description names. No functional change to
  the extension's own commands.

## 1.0.2 (2026-09-02)

- Listing copy follows the platform canon (heading case). No functional change.

## 1.0.1 (2026-09-01)

- The listing speaks the platform's one voice: the root sentence, the family
  table of every other way to ship, and this changelog (the Marketplace
  renders it as its own tab).
- Categories: AI and Chat.
- No functional change from 1.0.0.

## 1.0.0 (2026-09-01)

The 1.x extension speaks the 2.x ShipStatic platform. Upgrading from 0.2.x is
a break in one place: the credential.

- **One credential slot.** `shipstatic.setToken` stores a single token in
  SecretStorage, and it takes either platform population: a `ship-` API key or
  a `deploy-` deploy token. A value saved by 0.2.x under the old key is
  migrated silently on first run.
- **All fifteen ShipStatic tools in agent mode**, contributed through VS Code's
  MCP provider API: deploy a folder, then list, inspect, label and delete
  deployments, and set up custom domains end to end.
- **Deploys are attributed to the editor** (`via: vsc`) rather than to a
  generic MCP host.
- **The bundled server is composed, not patched.** The extension builds its
  stdio entry from `@shipstatic/mcp`'s exported `createServer`, so a version
  bump can no longer produce a server that starts and does nothing.
- **Requires VS Code 1.101 or later**, where
  `vscode.lm.registerMcpServerDefinitionProvider` was finalized. The floor is
  measured rather than assumed, and the suite runs a real editor at it.
- The published artifact is an allowlist: manifest, listing, licence, icon and
  the two bundles, and nothing else.

## 0.2.10 (2026-05-05)

Last of the 0.2.x line, which spoke the 1.x platform. Superseded by 1.0.0.
