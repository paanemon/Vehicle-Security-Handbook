/**
 * Writes the synthetic lab files in public/labs. The vehicle, message ids,
 * suppliers and advisories are invented. The output is the same every run.
 * Usage: node scripts/generate-lab-data.mjs
 */
import { writeFileSync } from 'node:fs';

const out = new URL('../public/labs/', import.meta.url);
let seed = 21434;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

const hex = (n, width) => n.toString(16).toUpperCase().padStart(width, '0');
/** Toy layout: byte 0 is a rolling counter, bytes 1 and 2 hold the value, high byte first. */
const frame = (t, id, count, value) => ({
  t,
  id,
  data: `${hex(count % 16, 2)} ${hex(Math.round(value), 4).replace(/(..)(..)/, '$1 $2')}`,
});

const messages = [
  { id: '110', period: 0.02, value: (t) => 1200 + 80 * t },
  { id: '1B0', period: 0.05, value: (t) => 300 + 12 * t },
  { id: '2A0', period: 0.1, value: () => 0 },
  { id: '310', period: 0.2, value: () => 742 },
  { id: '3C0', period: 0.5, value: () => 215 },
  { id: '4F0', period: 1, value: (t) => 8140 + (t > 5 ? 1 : 0) },
];

function normalLog(seconds) {
  const frames = [];
  for (const m of messages) {
    const start = random() * m.period;
    for (let i = 0; start + i * m.period < seconds; i++) {
      const t = start + i * m.period + (random() - 0.5) * m.period * 0.04;
      frames.push(frame(Math.max(0, t), m.id, i, m.value(t)));
    }
  }
  return frames;
}

const csv = (frames) =>
  [
    'time_s,id_hex,dlc,data_hex',
    ...frames.sort((a, b) => a.t - b.t).map((f) => `${f.t.toFixed(4)},${f.id},3,${f.data}`),
  ].join('\n') + '\n';

const clean = normalLog(10);
writeFileSync(new URL('can-log-normal.csv', out), csv(clean));

let odd = normalLog(10);
// 1. Extra copies of 2A0 with a counter that never advances, between 4 s and 6 s.
for (let t = 4.03; t < 6; t += 0.1) odd.push(frame(t, '2A0', 7, 1));
// 2. 3C0 goes silent after 7 s.
odd = odd.filter((f) => f.id !== '3C0' || f.t < 7);
// 3. An identifier that is not in the message list appears three times.
for (const t of [8.21, 8.26, 8.31]) odd.push(frame(t, '555', 0, 0));
writeFileSync(new URL('can-log-anomalies.csv', out), csv(odd));

const component = (name, version, supplier, license) => ({
  type: 'library',
  name,
  version,
  supplier: { name: supplier },
  licenses: [{ license: { name: license } }],
  purl: `pkg:generic/${name}@${version}`,
});
const sbom = {
  bomFormat: 'CycloneDX',
  specVersion: '1.5',
  version: 1,
  metadata: {
    timestamp: '2026-01-15T09:00:00Z',
    component: { type: 'firmware', name: 'example-ivi-firmware', version: '4.2.0' },
    properties: [{ name: 'note', value: 'Fictional training data. No component here is real.' }],
  },
  components: [
    component('exampletls', '2.8.1', 'Example TLS Project', 'Example Open License'),
    component('mediaparse', '1.4.0', 'Fictional Media Labs', 'Example Open License'),
    component('bluelink-stack', '5.0.3', 'Sample Radio GmbH', 'Commercial'),
    component('tinyjson', '0.9.7', 'Example Community', 'Example Open License'),
    component('mapview', '7.1.2', 'Demo Maps Ltd', 'Commercial'),
    component('oldzip', '1.1.0', 'Unmaintained Example', 'Example Open License'),
    component('updater-core', '3.3.0', 'Sample Motors', 'Proprietary'),
  ],
};
writeFileSync(new URL('sample-sbom.json', out), JSON.stringify(sbom, null, 2) + '\n');

const advisories = {
  note: 'Fictional advisories for training. They do not describe real software.',
  checked: '2026-02-01',
  latest: {
    exampletls: '3.0.4',
    mediaparse: '1.6.2',
    'bluelink-stack': '5.0.3',
    tinyjson: '1.2.0',
    mapview: '7.1.2',
    oldzip: '1.1.0',
    'updater-core': '3.3.0',
  },
  advisories: [
    {
      id: 'EX-2026-001',
      component: 'mediaparse',
      affected: '< 1.5.0',
      fixed: '1.5.0',
      severity: 'High',
      summary: 'Crafted media file causes memory corruption.',
    },
    {
      id: 'EX-2026-002',
      component: 'exampletls',
      affected: '< 2.8.0',
      fixed: '2.8.0',
      severity: 'High',
      summary: 'Certificate name check can be skipped.',
    },
    {
      id: 'EX-2026-003',
      component: 'oldzip',
      affected: '<= 1.1.0',
      fixed: null,
      severity: 'Medium',
      summary: 'Archive with many entries exhausts memory. Project is no longer maintained.',
    },
  ],
};
writeFileSync(new URL('sample-advisories.json', out), JSON.stringify(advisories, null, 2) + '\n');
console.log(`Wrote ${clean.length} normal and ${odd.length} anomalous frames, plus the SBOM files.`);
