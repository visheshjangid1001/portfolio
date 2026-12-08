const fs = require('node:fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/^\uFFFD/, '');
html = html.replaceAll('\uFFFD \u0014', '&rarr;');
html = html.replaceAll('\uFFFD\u0014\uFFFD', '*');
html = html.replaceAll('\uFFFD \u001C', '&darr;');
html = html.replaceAll('\uFFFD\u0018', '&uarr;');
html = html.replaceAll('\uFFFD \u001D', ' - ');
html = html.replaceAll('\uFFFD\u001D', ' - ');
html = html.replaceAll('\uFFFD"m', ' am');
html = html.replaceAll('\uFFFD"s', "'s");
html = html.replaceAll('\uFFFD"ve', ' have');
html = html.replaceAll('⬦', '...');
html = html.replaceAll('ï¿½', '');
html = html.replaceAll('R�0SUM�0', 'RESUME');
html = html.replaceAll('rÃ©sumÃ©', 'resume');
html = html.replaceAll('This opens your email app once visheshjangid1234@gmail.com is replaced with your real address.', 'Your email app will open with your message ready to send.');
html = html.replaceAll('Vishesh Jangid � Python', 'Vishesh Jangid - Python');
fs.writeFileSync('index.html', html);

let script = fs.readFileSync('js/script.js', 'utf8');
script = script.replace(/  if \(recipient === 'visheshjangid1234@gmail.com'\) \{[\s\S]*?\n  \}\r?\n\r?\n/, '');
fs.writeFileSync('js/script.js', script);
