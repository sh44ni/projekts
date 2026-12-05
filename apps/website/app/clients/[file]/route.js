import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { CLIENT_DISPLAY_SPECS } from '../../../../../content/clients';

export const dynamic = 'force-static';

export function generateStaticParams() {
  const dir = path.join(process.cwd(), 'clients');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(f => f.toLowerCase().endsWith('.svg'))
    .map(file => ({ file }));
}

export async function GET(_request, { params }) {
  const resolved = await params;
  const safeName = path.basename(resolved?.file || '');
  const filePath = path.join(process.cwd(), 'clients', safeName);
  if (!safeName.toLowerCase().endsWith('.svg') || !fs.existsSync(filePath)) {
    return new Response('Not found', { status: 404 });
  }
  const svgBuffer = fs.readFileSync(filePath);

  // Convert client logos > 3 KB into 2x retina transparent WebP at build time
  // so <img> consumers download ~2-4 KB instead of uncompressed vector traces.
  if (svgBuffer.length > 3_500) {
    const spec = CLIENT_DISPLAY_SPECS[safeName];
    const targetW = Math.max(96, (spec?.width || 120) * 2);
    const targetH = Math.max(40, (spec?.height || 34) * 2);
    const webpBuffer = await sharp(svgBuffer, { density: 240 })
      .resize(targetW, targetH, { fit: 'inside', withoutEnlargement: false })
      .webp({ quality: 82, alphaQuality: 92 })
      .toBuffer();

    return new Response(webpBuffer, {
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  return new Response(svgBuffer, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
