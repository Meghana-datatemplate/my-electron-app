// renderer.js runs in the browser/renderer context.
// It can only talk to main via the bridge exposed in preload.js.

window.addEventListener('DOMContentLoaded', async () => {
  // Display the app version from main process
  const version = await window.electronAPI.getVersion();
  document.getElementById('version-badge').textContent = `version: ${version}`;

  // Simple greeting button
  document.getElementById('greet-btn').addEventListener('click', () => {
    const output = document.getElementById('output');
    const messages = [
      'Hello from your Electron app! 👋',
      'Built with ❤️ and GitHub Actions',
      'Push to dev → CI builds your .exe automatically!',
      'You\'re awesome for making it this far. 🚀'
    ];
    const random = messages[Math.floor(Math.random() * messages.length)];
    output.textContent = random;
  });
});
