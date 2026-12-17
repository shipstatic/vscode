/**
 * THE BUNDLED MCP SERVER: `dist/mcp-server.js`, the file VS Code spawns as a
 * stdio child process. It is this extension's second entry point, and the only
 * one that is not the extension host.
 *
 * **The build never touches another package's bytes.** `@shipstatic/mcp`
 * exports `createServer` for exactly this consumer (its `src/index.ts`, "what
 * a second CONSUMER needs"), esbuild bundles this static import graph, and
 * `serverInfo.version` is the pin's by construction. `tests/mcp-entry.test.ts`
 * boots the artifact and asserts both, in each protocol revision.
 */

import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer } from '@shipstatic/mcp';
import Ship from '@shipstatic/ship';
import { DeploymentVia, SHIP_ENV } from '@shipstatic/types';

/**
 * The pinned `@shipstatic/mcp` version, substituted by esbuild's `define` from
 * that package's own manifest at build time: the version-from-pin law, with no
 * manifest read at runtime. A library must not assume it has a manifest, which
 * is why `createServer` takes the version as an argument.
 */
declare const MCP_VERSION: string;

function main(): void {
  // The credential arrives in the environment VS Code hands this child, which
  // `resolveMcpServerDefinition` builds from SecretStorage alone. It is
  // optional: without it, deployments go to the public account and answer with
  // a claim URL. One slot, any platform token: the server classifies it.
  const ship = new Ship({ token: process.env[SHIP_ENV.TOKEN] });
  // The SDK's stdio entry: the connection's first message picks the protocol
  // revision (2025 or 2026-07-28), and the factory builds its one server.
  // `via` names the distribution surface: this server ships inside the
  // `.vsix`, so its deploys are the extension's. `platform` decides what an
  // absolute path is for the upload's `path`, which only this process can ask
  // the machine.
  serveStdio(() =>
    createServer(ship, {
      version: MCP_VERSION,
      via: DeploymentVia.VSC,
      platform: process.platform,
    }),
  );

  // stdout is the JSON-RPC channel, so the banner goes to stderr, where VS
  // Code shows it in the server's output view. A server that prints nothing on
  // start is indistinguishable from one that started and does nothing.
  console.error('ShipStatic MCP Server running on stdio');
}

// A startup failure (a malformed `SHIP_TOKEN`, which the SDK refuses at
// construction) is reported on stderr, and the server never claims to be
// running.
try {
  main();
} catch (error) {
  console.error('Fatal error:', error);
  process.exit(1);
}
