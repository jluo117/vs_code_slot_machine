const vscode = require('vscode');
const path = require('path');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const disposable = vscode.commands.registerCommand('slotMachine.start', () => {
    const panel = vscode.window.createWebviewPanel(
      'slotMachine',
      'Slot Machine',
      vscode.ViewColumn.One,
      {
        enableScripts: true,
        localResourceRoots: [vscode.Uri.file(path.join(context.extensionPath, 'media'))]
      }
    );

    const mediaPath = path.join(context.extensionPath, 'media');
    const styleUri = panel.webview.asWebviewUri(vscode.Uri.file(path.join(mediaPath, 'style.css')));
    const scriptUri = panel.webview.asWebviewUri(vscode.Uri.file(path.join(mediaPath, 'script.js')));

    panel.webview.html = getWebviewContent(styleUri, scriptUri);

    panel.webview.onDidReceiveMessage(message => {
      if (message.command === 'alert') {
        vscode.window.showInformationMessage(message.text);
      }
    }, undefined, context.subscriptions);
  });

  context.subscriptions.push(disposable);
}

function getWebviewContent(styleUri, scriptUri) {
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link href="${styleUri}" rel="stylesheet" />
  <title>Slot Machine</title>
</head>
<body>
  <div class="container">
    <h1>VS Code Slot Machine</h1>
    <div class="reels">
      <div class="reel" id="r1">🍒</div>
      <div class="reel" id="r2">🍋</div>
      <div class="reel" id="r3">🍊</div>
    </div>
    <button id="spin">SPIN</button>
    <div id="message"></div>
  </div>
  <script src="${scriptUri}"></script>
</body>
</html>`;
}

function deactivate() {}

module.exports = { activate, deactivate };
