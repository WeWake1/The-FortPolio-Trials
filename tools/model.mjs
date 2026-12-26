// Squeeze the Blender export for the web: weld, reorder, quantise, meshopt.
// Mesh and node names are kept, the site looks parts up by name.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { prune, quantize, reorder, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

const doc = await io.read('blender/build/guitar_raw.glb');
await doc.transform(
  weld(),
  reorder({ encoder: MeshoptEncoder, target: 'size' }),
  quantize({ quantizePosition: 14, quantizeNormal: 10 }),
  prune({ keepLeaves: true }),
);
doc.createExtension(EXTMeshoptCompression).setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });

await mkdir('public/model', { recursive: true });
await io.write('public/model/guitar.glb', doc);
const parts = JSON.parse(await readFile('blender/build/parts.json', 'utf8'));
await writeFile('public/model/parts.json', JSON.stringify(parts));
for (const f of ['guitar.glb', 'parts.json']) console.log(f, ((await stat(`public/model/${f}`)).size / 1024).toFixed(0), 'KB');
