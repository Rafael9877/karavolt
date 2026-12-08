const fs = require('fs');
const [origem, destino] = process.argv.slice(2);
let html = fs.readFileSync(origem, 'utf8');
const tag = '<script src="native-shim.js"></script>';
html = html.includes('</head>')
  ? html.replace('</head>', tag + '\n</head>')
  : tag + '\n' + html;
fs.writeFileSync(destino, html);
