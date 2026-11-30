import { beforeEach, describe, expect, it, vi } from 'vitest';
import { activate, deactivate } from '../src/extension';
import { _statusBarItem, commands, createMockContext, lm, window } from './vscode.mock';

vi.mock('@shipstatic/ship', () => ({ default: vi.fn() }));

/**
 * @file The activation wiring — what every other test file assumes has run.
 *
 * `extension.ts` had no mirror until 1.0.0, which is exactly backwards: it is
 * the file that decides what exists.
 */
describe('activate', () => {
  let ctx: ReturnType<typeof createMockContext>;

  beforeEach(() => {
    ctx = createMockContext();
    vi.clearAllMocks();
    commands.registerCommand.mockImplementation(() => ({ dispose: () => {} }));
    lm.registerMcpServerDefinitionProvider.mockImplementation(() => ({ dispose: () => {} }));
  });

  it('registers the MCP provider under the id the manifest contributes', () => {
    activate(ctx);

    expect(lm.registerMcpServerDefinitionProvider).toHaveBeenCalledWith(
      'shipstatic',
      expect.any(Object),
    );
  });

  it('registers every contributed command', () => {
    activate(ctx);

    const registered = commands.registerCommand.mock.calls.map((c: any[]) => c[0]);
    expect(registered.sort()).toEqual([
      'shipstatic.deploy',
      'shipstatic.deployWithPassword',
      'shipstatic.setToken',
      'shipstatic.whoami',
    ]);
  });

  it('shows the status bar item', () => {
    activate(ctx);

    expect(window.createStatusBarItem).toHaveBeenCalled();
    expect(_statusBarItem.show).toHaveBeenCalled();
  });

  it('registers everything as a disposable', () => {
    activate(ctx);

    // Provider + emitter + four commands + status bar item.
    expect(ctx.subscriptions.length).toBe(7);
  });

  it('reads and writes no stored secret', () => {
    // Activation only wires things up. The token is read when the agent's
    // server starts or a command runs, never at startup.
    activate(ctx);

    expect(ctx.secrets.get).not.toHaveBeenCalled();
    expect(ctx.secrets.store).not.toHaveBeenCalled();
    expect(ctx.secrets.delete).not.toHaveBeenCalled();
  });
});

describe('deactivate', () => {
  it('has nothing to undo — every resource is a context subscription', () => {
    expect(deactivate()).toBeUndefined();
  });
});
