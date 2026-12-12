/* Umbrella-neuron readout. Run with: node tests/neuron.test.mjs */
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'js/widgets.js'), 'utf8');
const sandbox = { window: {} };
sandbox.window = sandbox;
createContext(sandbox);
runInContext(src, sandbox);
const read = sandbox.window.AIQ_WIDGETS.umbrellaReadout;

let failed = 0;
function assert(cond, msg) {
  if (!cond) { failed++; console.error('FAIL:', msg); }
  else console.log('ok:', msg);
}

function check(p, expect) {
  const r = read(p);
  assert(r.bring + r.leave === 100, p + ' percents sum to 100 (' + r.bring + '+' + r.leave + ')');
  assert(r.bring === expect.bring, p + ' bring ' + r.bring + ' expected ' + expect.bring);
  assert(r.leave === expect.leave, p + ' leave ' + r.leave + ' expected ' + expect.leave);
  assert(r.choice === expect.choice, p + ' choice ' + r.choice);
  assert(r.uncertain === expect.uncertain, p + ' uncertain ' + r.uncertain);
}

check(0.21, { bring: 21, leave: 79, choice: 'leave', uncertain: false });
check(0.79, { bring: 79, leave: 21, choice: 'bring', uncertain: false });
check(0.5, { bring: 50, leave: 50, choice: 'uncertain', uncertain: true });
check(0.45, { bring: 45, leave: 55, choice: 'leave', uncertain: true });
check(0.55, { bring: 55, leave: 45, choice: 'bring', uncertain: true });
check(0.44, { bring: 44, leave: 56, choice: 'leave', uncertain: false });
check(0.56, { bring: 56, leave: 44, choice: 'bring', uncertain: false });
check(0.445, { bring: 45, leave: 55, choice: 'leave', uncertain: true });
check(0.554, { bring: 55, leave: 45, choice: 'bring', uncertain: true });
check(0.555, { bring: 56, leave: 44, choice: 'bring', uncertain: false });

assert(!src.includes('% confident'), 'The old confidence label is gone');
assert(src.includes('if (L < 0.3)'), 'Training completion rule is unchanged');

if (failed) { console.error(failed + ' failed'); process.exit(1); }
console.log('All neuron readout checks passed');
