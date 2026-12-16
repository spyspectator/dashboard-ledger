const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const URL_HOME = 'https://dashboardledger.web.app/';
const HOST = new URL(URL_HOME).host;

if (!app.requestSingleInstanceLock()) { app.quit(); }

let win;
function create() {
  win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 380, minHeight: 600,
    title: 'Dashboard Ledger',
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#011960',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  win.loadURL(URL_HOME);
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => {
    if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
  });
  // Links to other sites open in the normal browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^(https?:|mailto:)/i.test(url)) {
      if (new URL(url).host === HOST) return { action: 'allow' };
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    try {
      const u = new URL(url);
      if (u.protocol === 'file:') return;
      if (u.host !== HOST && /^(https?:|mailto:)/i.test(u.protocol)) { e.preventDefault(); shell.openExternal(url); }
    } catch (_) { e.preventDefault(); }
  });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
