import { mkdir, readdir } from 'node:fs/promises';
import sharp from 'sharp';

await mkdir('public/previews', { recursive: true });
await sharp('public/profile.png')
  .resize(512)
  .webp({ quality: 90 })
  .toFile('public/previews/profile.webp');
for (const file of await readdir('public/apps')) {
  if (!/\.(jpg|png)$/.test(file)) continue;
  const name = file.split('.')[0];
  const width = ['chairside', 'kiosk'].includes(name)
    ? 1024
    : /^(drh|elva)-/.test(name)
      ? 512
      : 240;
  await sharp('public/apps/' + file)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile('public/previews/' + name + '.webp');
}
