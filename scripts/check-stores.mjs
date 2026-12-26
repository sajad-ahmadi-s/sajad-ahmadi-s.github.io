import { readFileSync, globSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const links = new Set();
for (const file of globSync('dist/work/**/*.html')) {
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(
    /href="(https:\/\/(?:apps\.apple\.com|play\.google\.com|cafebazaar\.ir)\/[^"]+)"/g,
  ))
    links.add(href.replaceAll('&amp;', '&'));
}
if (!links.size)
  throw new Error('Build the work pages before checking store links.');
for (const url of links) {
  try {
    const status = execFileSync(
      'curl',
      [
        '-sSL',
        '--proto',
        '=https',
        '--max-time',
        '20',
        '--retry',
        '1',
        '-o',
        '/dev/null',
        '-w',
        '%{http_code}',
        url,
      ],
      { encoding: 'utf8' },
    );
    console.log(status, url);
    if (!status.startsWith('2')) process.exitCode = 1;
  } catch (error) {
    console.error(url, error.message);
    process.exitCode = 1;
  }
}
