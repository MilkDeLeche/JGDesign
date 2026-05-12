import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const srcDir = path.join(root, 'src');
const assetExtensions = new Set(['.gif', '.jpeg', '.jpg', '.png', '.webp']);
const ignoredDirs = new Set(['node_modules', 'dist', '.git']);
const missing = [];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function publicPathExists(publicPath) {
  const decodedPath = decodeURIComponent(publicPath);
  const normalizedPath = decodedPath.replace(/^\/+/, '').split('/').join(path.sep);
  const targetPath = path.join(publicDir, normalizedPath);

  return fs.existsSync(targetPath);
}

const sourceFiles = walk(srcDir).filter((file) => /\.(ts|tsx|js|jsx)$/.test(file));

for (const file of sourceFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const matches = source.matchAll(/['"`](\/(?:img|images)\/[^'"`]+?\.(?:gif|jpe?g|png|webp))['"`]/gi);

  for (const match of matches) {
    const assetPath = match[1];
    const extension = path.extname(assetPath).toLowerCase();

    if (!assetExtensions.has(extension) || publicPathExists(assetPath)) continue;

    missing.push({
      file: path.relative(root, file),
      path: assetPath,
    });
  }
}

if (missing.length > 0) {
  console.error('Missing public image assets:');
  for (const item of missing) {
    console.error(`- ${item.file}: ${item.path}`);
  }
  process.exit(1);
}

console.log(`Checked ${sourceFiles.length} source files. No missing public image assets found.`);
