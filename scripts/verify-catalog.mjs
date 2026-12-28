import fs from 'node:fs';
import path from 'node:path';

const catalogPath = path.resolve('src/data/catalog.ts');
const stacksPath = path.resolve('src/data/stacks.ts');

const catalogSrc = fs.readFileSync(catalogPath, 'utf8');
const stacksSrc = fs.readFileSync(stacksPath, 'utf8');

const idMatches = [...catalogSrc.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
const urlMatches = [...catalogSrc.matchAll(/url:\s*'([^']+)'/g)].map((m) => m[1]);
const catMatches = [...catalogSrc.matchAll(/category:\s*'([^']+)'/g)].map((m) => m[1]);

const uniqueIds = new Set(idMatches);
if (uniqueIds.size !== idMatches.length) {
  console.error('Duplicate tool IDs found in catalog.ts');
  process.exit(1);
}

if (idMatches.length < 40 || idMatches.length > 60) {
  console.error(`Expected 40-60 tools, found ${idMatches.length}`);
  process.exit(1);
}

if (!uniqueIds.has('cloud-atlas')) {
  console.error('Required tool cloud-atlas is missing');
  process.exit(1);
}

for (const u of urlMatches) {
  if (!u.startsWith('https://')) {
    console.error(`Non-HTTPS URL found: ${u}`);
    process.exit(1);
  }
}

const referencedIds = [
  ...[...stacksSrc.matchAll(/toolId:\s*'([^']+)'/g)].map((m) => m[1]),
  ...[...stacksSrc.matchAll(/alternativeIds:\s*\[([^\]]+)\]/g)].flatMap((m) =>
    [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1])
  ),
];

for (const refId of referencedIds) {
  if (!uniqueIds.has(refId)) {
    console.error(`Workflow references unknown toolId: ${refId}`);
    process.exit(1);
  }
}

const byCat = catMatches.reduce((acc, c) => {
  acc[c] = (acc[c] || 0) + 1;
  return acc;
}, {});

console.log(`Catalog verified: ${idMatches.length} unique resources across ${Object.keys(byCat).length} categories.`);
console.log('Counts by category:', byCat);
