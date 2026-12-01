import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const sharp=require('sharp');
const root=path.resolve(fileURLToPath(new URL('..',import.meta.url)));
const graphic=await sharp(path.join(root,'static/figures/graphical-abstract.svg')).resize(1120).png().toBuffer();
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'+
'<rect width="1200" height="630" fill="#fbfbfd"/><rect width="1200" height="8" fill="#002d72"/>'+
'<g font-family="Arial,DejaVu Sans,sans-serif" fill="#002d72">'+
'<text x="52" y="55" font-size="23" font-weight="700">SOLARIS · JOHNS HOPKINS UNIVERSITY</text>'+
'<text x="1148" y="55" text-anchor="end" font-size="20">CDC 2026 · Accepted</text>'+
'<text x="52" y="133" font-size="47" font-weight="700">Learning fast battery dispatch</text>'+
'<text x="52" y="177" font-size="25" fill="#5b6470">State feedback · One-step safety filter · Rainflow training</text>'+
'<text x="52" y="304" font-size="73" font-weight="700">25× faster</text>'+
'<text x="55" y="341" font-size="23" fill="#5b6470">Reported speedup versus mixed-integer MPC</text>'+
'<text x="55" y="417" font-size="34" font-weight="700">100% feasibility</text>'+
'<text x="55" y="472" font-size="34" font-weight="700">6.9% cost gap</text>'+
'<text x="52" y="586" font-size="21" fill="#5b6470">Seven-day simulation · One 10 kWh battery · arXiv:2609.28698</text></g>'+
'<image x="582" y="230" width="570" height="294" href="data:image/png;base64,'+graphic.toString('base64')+'"/></svg>';
await fs.writeFile(path.join(root,'static/og.svg'),svg);
await sharp(Buffer.from(svg)).png().toFile(path.join(root,'static/og.png'));
console.log('Created 1200 × 630 social preview from the original graphical abstract.');

