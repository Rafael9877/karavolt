const { app, BrowserWindow, session } = require('electron');
const path = require('path');

const SITE = 'https://megakaraoke.vercel.app';

function criarJanela() {
  const win = new BrowserWindow({
    width: 450,
    height: 900,
    minWidth: 360,
    minHeight: 640,
    title: 'Karavolt',
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  const ses = session.defaultSession;

  // Permite a busca de vídeos (API do site) a partir do app
  ses.webRequest.onHeadersReceived((details, callback) => {
    const headers = details.responseHeaders || {};
    if (details.url.startsWith(SITE)) {
      headers['Access-Control-Allow-Origin'] = ['*'];
    }
    callback({ responseHeaders: headers });
  });

  // Evita o erro 153 do player do YouTube fora do navegador
  ses.webRequest.onBeforeSendHeaders({ urls: ['https://*.youtube.com/*'] }, (details, callback) => {
    details.requestHeaders['Referer'] = SITE + '/';
    callback({ requestHeaders: details.requestHeaders });
  });

  criarJanela();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on('window-all-closed', () => {
  app.quit();
});
