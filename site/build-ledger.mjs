import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const basinroom = resolve(process.argv[2] || '../basinroom');
const { makeProject } = await import(pathToFileURL(resolve(basinroom, 'model.mjs')));
const { compareProject } = await import(pathToFileURL(resolve(basinroom, 'engine.mjs')));
const results = compareProject(makeProject('court'));
const records = ['baseline', 'proposal'].map(side => ({
  label: side === 'baseline' ? 'Baseline' : 'Proposal',
  series: results[side].series.map(row =>
    Object.fromEntries(['infiltration', 'storage', 'discharge'].map(key => [key, Number(row[key].toFixed(5))])),
  ),
}));
await writeFile(new URL('../assets/courtyard-series.json', import.meta.url), JSON.stringify(records) + '\n');
