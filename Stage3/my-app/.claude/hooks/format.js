const { execFileSync } = require('child_process');
const path = require('path');
const SUPPORTED = ['.js', '.jsx', '.ts', '.tsx', '.json', '.css', '.scss', '.html', '.md'];

let input = '';

process.stdin.on('data', (chunk) => (input += chunk));

process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const file = data?.tool_input?.file_path;
    if (!file || !SUPPORTED.includes(path.extname(file))) return;
    execFileSync('npx', ['prettier', '--write', file], {
      stdio: 'ignore',
      shell: process.platform === 'win32',
    });
  } catch {
    // Formatlama alınmasa belə Claude-un işini dayandırmırıq
  }
});
