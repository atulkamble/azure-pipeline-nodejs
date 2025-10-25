// Minimal build script to demonstrate CI build step without external dependencies.
// It creates a small file in ./dist so the pipeline has an artifact-like output if you choose to publish it.

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const outputPath = path.join(distDir, 'build-info.txt');
fs.writeFileSync(outputPath, `Build complete at ${new Date().toISOString()}\n`, 'utf8');

console.log(`Build complete -> ${path.relative(process.cwd(), outputPath)}`);
