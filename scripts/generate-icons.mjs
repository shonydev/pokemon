import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('../public/favicon.svg', import.meta.url))

for (const size of [180, 192, 512]) {
  const output = size === 180
    ? '../public/apple-touch-icon.png'
    : `../public/icon-${size}.png`

  await sharp(source)
    .resize(size, size)
    .png()
    .toFile(fileURLToPath(new URL(output, import.meta.url)))
}

console.log('Poké Ball icons generated for iOS and PWA.')
