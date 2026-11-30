import { API_KEY, DEPLOY_TOKEN, validateToken } from '@shipstatic/types';
import * as vscode from 'vscode';

/**
 * One credential slot, one secret. `token` carries any platform token — a
 * `ship-` API key, a `deploy-` deploy token, or an opaque bearer — and the
 * SERVER classifies it by shape. This extension never inspects what it holds,
 * which is why a new credential population will never require a release here.
 */
const SECRET_KEY = 'shipstatic.token';

export async function getToken(context: vscode.ExtensionContext): Promise<string | undefined> {
  return context.secrets.get(SECRET_KEY);
}

export async function setToken(context: vscode.ExtensionContext): Promise<string | undefined> {
  const token = await vscode.window.showInputBox({
    title: 'ShipStatic token',
    prompt: 'Paste an API key or a deploy token. One slot takes either.',
    placeHolder: `${API_KEY.PREFIX}… or ${DEPLOY_TOKEN.PREFIX}…`,
    password: true,
    ignoreFocusOut: true,
    // Delegated to the platform's own boundary validator so the rule lives in
    // one place: it applies the strict format rules to the two shapes it
    // recognises and asks only that anything else be non-empty, because an
    // opaque bearer's validity is the server's to decide.
    validateInput: (value) => {
      try {
        validateToken(value);
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : 'Invalid token';
      }
    },
  });

  if (token) {
    await context.secrets.store(SECRET_KEY, token);
    return token;
  }

  return undefined;
}
