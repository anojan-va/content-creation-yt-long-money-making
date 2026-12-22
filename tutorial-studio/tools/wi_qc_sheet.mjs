import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
const root = '/home/user/content-creation-yt-long-money-making/tutorial-studio/shotlab';
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/entry_wi.tsx'), publicDir: path.join(root, 'public') });
const browserExecutable = process.env.CHROME_PATH;
const composition = await selectComposition({ serveUrl, id: 'WIQ', browserExecutable });
const warns = new Set();
await renderMedia({ composition, serveUrl, codec: 'h264', outputLocation: process.argv[2], concurrency: 1, chromiumOptions: { gl: 'angle' }, imageFormat: 'jpeg', jpegQuality: 90, browserExecutable,
  onBrowserLog: (l) => { if (l.text.includes('CUEWARN') || l.type === 'error') warns.add(l.text.slice(0, 300)); } });
console.log([...warns].join('\n')); console.log('QDONE');
