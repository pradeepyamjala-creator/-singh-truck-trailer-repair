import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const output = resolve('public/service-photos');
mkdirSync(output, { recursive: true });
for (const key of ['tire', 'brakes', 'air', 'electrical', 'roadside']) {
  const encoded = readFileSync(resolve('assets/service-photos', key + '.webp.b64'), 'utf8').trim();
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.subarray(0,4).toString() !== 'RIFF' || bytes.subarray(8,12).toString() !== 'WEBP') throw new Error('Invalid service photo: ' + key);
  writeFileSync(resolve(output, key + '.webp'), bytes);
}
