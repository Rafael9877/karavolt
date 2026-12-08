// Karavolt: ajustes para rodar dentro do APK e do app do Windows
(function () {
  var SITE = 'https://megakaraoke.vercel.app';
  var LOCAL_API = /^(https?:\/\/localhost(:\d+)?)?\/?api\//;
  var APP_VERSION = 28;
  var RELEASE_URL = 'https://github.com/Rafael9877/karavolt/releases/latest';

  var originalFetch = window.fetch;
  if (originalFetch) {
    window.fetch = function (input, init) {
      if (typeof input === 'string') input = input.replace(LOCAL_API, SITE + '/api/');
      return originalFetch.call(this, input, init);
    };
  }

  function isNative() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  function mostrarBanner(v) {
    if (document.getElementById('kvUpdate')) return;
    var b = document.createElement('div');
    b.id = 'kvUpdate';
    b.textContent = 'Nova atualização disponível (v' + v + '). Toque para baixar';
    b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;padding:12px 14px;background:#16a34a;color:#fff;font:600 14px sans-serif;text-align:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.5)';
    b.onclick = function () { window.open(RELEASE_URL, '_blank'); };
    document.body.appendChild(b);
  }

  function notificar(v) {
    var P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
    if (!P) return;
    if (localStorage.getItem('kvNotificado') === String(v)) return;
    P.requestPermissions().then(function () {
      return P.schedule({ notifications: [{
        id: 1001,
        title: 'Karavolt atualizado',
        body: 'Nova versão v' + v + ' disponível. Abra o app para baixar.',
        schedule: { at: new Date(Date.now() + 1000) }
      }] });
    }).then(function () {
      localStorage.setItem('kvNotificado', String(v));
    }).catch(function () {});
  }

  function verificarAtualizacao() {
    if (!isNative()) return;
    var f = originalFetch || window.fetch;
    f(SITE + '/version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (info) {
        if (!info || !(Number(info.version) > APP_VERSION)) return;
        mostrarBanner(info.version);
        notificar(info.version);
      })
      .catch(function () {});
  }

  window.addEventListener('load', verificarAtualizacao);
})();
