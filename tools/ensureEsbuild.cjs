try {
  require('esbuild');
} catch (error) {
  const { execSync } = require('child_process');
  execSync('npm install esbuild@0.17.19 --no-fund --no-audit', { stdio: 'inherit' });
}
