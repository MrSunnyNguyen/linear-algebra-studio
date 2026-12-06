// Offline preview only. Use npm run build in frontend/ for production.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const modules = ['frontend/src/i18n.js', 'frontend/src/api.js', 'frontend/src/model.js', 'frontend/src/catalog.js', 'frontend/src/Learning.jsx', 'frontend/src/visualization/animation.js', 'frontend/src/visualization/ExploreLab.jsx', 'frontend/src/Workspace.jsx', 'frontend/src/App.jsx', 'preview/offline.jsx'];
let bundle = '(function(){\n"use strict";\nconst modules = {}, cache = {};\n';
for (const file of modules) {
  const result = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), {
    fileName: file,
    compilerOptions: { jsx: ts.JsxEmit.React, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    reportDiagnostics: true
  });
  if (result.diagnostics.some(d => d.category === ts.DiagnosticCategory.Error)) throw new Error(`Compile error: ${file}`);
  bundle += `modules[${JSON.stringify(file)}] = function(require,module,exports){\n${result.outputText}\n};\n`;
}
bundle += `function load(id) {\n  if(id==='react') return window.React;\n  if(id==='react-dom') return window.ReactDOM;\n  if(cache[id]) return cache[id].exports;\n  if(!modules[id]) throw Error('Unknown module: '+id);\n  const module=cache[id]={exports:{}};\n  const localRequire=request=>{\n    if(!request.startsWith('.')) return load(request);\n    const parts=id.split('/').slice(0,-1);\n    request.split('/').forEach(part=>{if(part==='..')parts.pop();else if(part!=='.')parts.push(part);});\n    return load(parts.join('/'));\n  };\n  modules[id](localRequire,module,module.exports);\n  return module.exports;\n}\nload('preview/offline.jsx');\n})();\n`;
fs.writeFileSync(path.join(__dirname, 'assets/app.js'), bundle);
fs.copyFileSync(path.join(root,'frontend/src/styles.css'), path.join(__dirname,'assets/styles.css'));
