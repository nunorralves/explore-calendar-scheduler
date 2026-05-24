const fs = require('fs');
const path = require('path');

// Patch nested postcss exports for Node.js v25 compatibility
const pkgPath = path.join(
  __dirname,
  '..',
  'node_modules',
  'postcss-safe-parser',
  'node_modules',
  'postcss',
  'package.json'
);

try {
  const content = fs.readFileSync(pkgPath, 'utf8');
  if (content.includes('"./": "./"')) {
    const patched = content.replace(
      '"./": "./"',
      '"./lib/tokenize": "./lib/tokenize.js",\n    "./lib/comment": "./lib/comment.js",\n    "./lib/parser": "./lib/parser.js",\n    "./lib/*": "./lib/*"'
    );
    fs.writeFileSync(pkgPath, patched);
    console.log('✅ Patched nested postcss exports for Node.js v25 compatibility');
  } else {
    console.log('ℹ️  Nested postcss already patched');
  }
} catch (err) {
  console.error('❌ Failed to patch nested postcss:', err.message);
}