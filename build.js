// Baut index.html (Webseite mit PWA) und artefakt.html (ohne PWA) aus src/app.html + data/*.js
const fs=require('fs');
const order=['arzt','eltern','amt','job','einkauf','telefon'];
const data=order.filter(n=>fs.existsSync('data/'+n+'.js')).map(n=>fs.readFileSync('data/'+n+'.js','utf8')).join('\n');
const src=fs.readFileSync('src/app.html','utf8').replace('/*DATA*/',()=>data);
fs.writeFileSync('index.html',src);
fs.writeFileSync('artefakt.html',src.replace(/<!--PWA-->[\s\S]*?<!--\/PWA-->\n?/g,''));
console.log('gebaut:',order.filter(n=>fs.existsSync('data/'+n+'.js')).join(', '));
