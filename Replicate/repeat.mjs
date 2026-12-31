import {readFileSync, readdirSync} from 'node:fs';
import {OceanField, haversine} from './code/drift-core.mjs';
import {refineTrajectory} from './code/refinement-core.mjs';

const at = path => new URL(path, import.meta.url);
const json = path => JSON.parse(readFileSync(at(path)));
const manifest = json('data/oscar-native-manifest.json');
const bytes = readFileSync(at('data/' + manifest.binaryFile));
const field = new OceanField(manifest, new Float32Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)));
const wanted = process.argv.slice(2);
const ids = wanted.length ? wanted : readdirSync(at('paths/')).filter(f => f.startsWith('official-')).map(f => f.slice(0, -5)).sort();

for (const id of ids) {
  const study = json(`paths/${id}.json`);
  let sameOutcome = 0, passed = 0, savedPassed = 0, largest = 0;
  for (const saved of study.tracks) {
    const [lat, lon] = Array.isArray(saved.start) ? saved.start : [saved.start.lat, saved.start.lon];
    const run = refineTrajectory(field, {lat, lon}, saved.release, study.target, study.options);
    if (run.status === saved.status) sameOutcome++;
    if (run.status === 'complete') passed++;
    if (saved.status === 'complete') savedPassed++;
    if (run.status === 'complete' && saved.status === 'complete') largest = Math.max(largest, haversine(run.end, saved.end));
  }
  console.log(`${id}: ${passed} paths passed (study: ${savedPassed}); same outcome for ${sameOutcome} of ${study.tracks.length}; largest end-point difference ${(largest * 1000).toFixed(3)} m`);
}
