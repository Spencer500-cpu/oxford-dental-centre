import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const imageDirectory = path.resolve('public/images')
const files = await readdir(imageDirectory)
const sourceImages = files.filter(file => /\.(jpe?g)$/i.test(file))
let sourceBytes = 0
let optimizedBytes = 0

for (const file of sourceImages) {
  const sourcePath = path.join(imageDirectory, file)
  const outputPath = sourcePath.replace(/\.(jpe?g)$/i, '.webp')
  const targetWidth = file === 'hero-dental.jpg' ? 1920 : 1440

  await sharp(sourcePath)
    .resize({ width: targetWidth, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(outputPath)

  sourceBytes += (await stat(sourcePath)).size
  optimizedBytes += (await stat(outputPath)).size
}

const reduction = sourceBytes === 0 ? 0 : Math.round((1 - optimizedBytes / sourceBytes) * 100)
console.log(`Optimized ${sourceImages.length} images to WebP (${reduction}% smaller overall).`)
