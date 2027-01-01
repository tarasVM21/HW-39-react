const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
process.env.GENERATE_SOURCEMAP = 'false';
execFileSync(
  process.execPath,
  [require.resolve('react-scripts/scripts/build')],
  { stdio: 'inherit' }
);
fs.rmSync('docs/static', { recursive: true, force: true });
fs.cpSync('build', 'docs', { recursive: true });
fs.writeFileSync('docs/.nojekyll', '');
