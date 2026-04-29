import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist/popup', {
  recursive: true,
});

await Promise.all([
  copyFile('src/popup/popup.html', 'dist/popup/popup.html'),
  copyFile('src/popup/popup.css', 'dist/popup/popup.css'),
]);
