/*
  Checks that the source code is explained:
    - every file starts with a comment that says what it is for
    - every function at the top level has a comment above it
    - every function with several statements has numbered steps inside
  Run it with:  npm run check
*/

const fs = require('fs');
const path = require('path');
const acorn = require('acorn');

const SRC = path.join(__dirname, '..', 'src');

// All .js files in a folder, also in the folders inside it.
function filesIn(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
    // 1. A folder: look inside. A script: keep it. Anything else: skip it.
    const p = path.join(dir, f.name);
    if (f.isDirectory()) return filesIn(p);
    return f.name.endsWith('.js') ? [p] : [];
  });
}

// Goes through a piece of code and calls f(node, name) for every function in it.
function eachFunction(node, f, name = '') {
  // 1. Not a piece of code.
  if (!node || typeof node.type !== 'string') return;
  // 2. Remember the last name we saw, for the message.
  const own = node.id?.name || (node.type === 'Property' && node.key.name) || name;
  // 3. A function: tell about it.
  if (/Function/.test(node.type)) f(node, own);
  // 4. Look at everything inside it.
  for (const k in node) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach((x) => eachFunction(x, f, own));
    else if (v && typeof v === 'object') eachFunction(v, f, own);
  }
}

// Checks one file and gives back what is missing.
function check(file) {
  const code = fs.readFileSync(file, 'utf8');
  const missing = [];
  const line = (pos) => code.slice(0, pos).split('\n').length;
  // 1. The comment at the top.
  if (!code.startsWith('/*')) missing.push([1, 'no explanation at the top of the file']);
  // 2. The functions at the top level: is there a comment on the line above?
  const comments = [];
  const tree = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script', locations: true, onComment: comments });
  const commentEnds = new Set(comments.map((c) => c.loc.end.line));
  for (const s of tree.body) {
    const init = s.declarations?.[0].init;
    const isFunction = s.type === 'FunctionDeclaration' || /Function/.test(init?.type || '');
    if (isFunction && !commentEnds.has(s.loc.start.line - 1)) {
      missing.push([s.loc.start.line, (s.id || s.declarations[0].id).name + ' has no comment above it']);
    }
  }
  // 3. The steps inside: look for a comment that starts with a number.
  eachFunction(tree, (fn, name) => {
    if (fn.body.type !== 'BlockStatement' || fn.body.body.length < 4) return;
    const steps = comments.some((c) => c.start > fn.start && c.end < fn.end && /^ \d/.test(c.value));
    if (!steps) missing.push([line(fn.start), (name || 'a function') + ' has no numbered steps']);
  });
  return missing;
}

// Check all files and show what is missing.
let count = 0;
for (const file of [...filesIn(path.join(SRC, 'game')), ...filesIn(path.join(SRC, 'engine')), ...filesIn(__dirname)]) {
  for (const [line, what] of check(file)) {
    count++;
    console.log(path.relative(path.join(SRC, '..'), file) + ':' + line + '  ' + what);
  }
}
console.log(count ? count + ' comments are missing' : 'Everything is explained');
process.exitCode = count ? 1 : 0;
