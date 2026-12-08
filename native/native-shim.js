// Karavolt: faz a API do site funcionar dentro do APK e do app do Windows
(function () {
  var SITE = 'https://megakaraoke.vercel.app';
  var LOCAL_API = /^(https?:\/\/localhost(:\d+)?)?\/?api\//;
  var originalFetch = window.fetch;
  if (!originalFetch) return;
  window.fetch = function (input, init) {
    if (typeof input === 'string') {
      input = input.replace(LOCAL_API, SITE + '/api/');
    }
    return originalFetch.call(this, input, init);
  };
})();
