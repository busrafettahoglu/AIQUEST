/* Next-token temperature and sequence. Run with: node tests/nextword.test.mjs */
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
const dist = sandbox.window.AIQ_WIDGETS.nextTokenDist;

let failed = 0;
function assert(cond, msg) {
  if (!cond) { failed++; console.error('FAIL:', msg); }
  else console.log('ok:', msg);
}

function byWord(rows) {
  return Object.fromEntries(rows.map((r) => [r.w, r]));
}

function checkSum(label, rows) {
  const sum = rows.reduce((a, r) => a + r.pct, 0);
  assert(sum === 100, label + ' percents sum to 100 (' + sum + ')');
}

const blue = 'The sky is blue';
const low = dist(blue, 0.2);
const mid = dist(blue, 1);
const high = dist(blue, 2.5);
checkSum('low', low);
checkSum('mid', mid);
checkSum('high', high);

const lowMap = byWord(low);
const midMap = byWord(mid);
const highMap = byWord(high);
assert(midMap['.'].pct === 40 && midMap.and.pct === 35 && midMap.because.pct === 15 && midMap.today.pct === 10, 'temperature 1 keeps the base chances');
assert(low[0].w === '.' && low[0].pct > mid[0].pct, 'low temperature concentrates on the most likely token (' + low[0].pct + ' > ' + mid[0].pct + ')');
assert(high[0].pct < mid[0].pct, 'higher temperature lowers the leader (' + high[0].pct + ' < ' + mid[0].pct + ')');
assert(Math.min(...high.map((r) => r.pct)) > Math.min(...low.map((r) => r.pct)), 'higher temperature gives the least likely token a larger share');
assert(lowMap.today.pct < highMap.today.pct, 'today rises when temperature rises');

const sky = dist('The sky is', 1);
const after = dist('The sky is blue', 1);
const afterAnd = dist('The sky is blue and', 1);
assert(byWord(sky).blue && !byWord(sky).because, 'the starter sequence predicts blue, not because');
assert(byWord(after).because && !byWord(after).blue, 'adding blue recalculates a different next-token list');
assert(afterAnd.map((r) => r.w).join() !== after.map((r) => r.w).join(), 'adding and recalculates again from the updated ending');
checkSum('after and', afterAnd);

assert(src.includes('(lower = more concentrated · higher = more varied)'), 'temperature label says concentrated versus varied');
assert(src.includes('without making every word equally likely'), 'higher temperature is not described as equal chances');
assert(src.includes('Real language models consider many more tokens within their context window.'), 'context is limited to the context window');
assert(!src.includes('full sequence'), 'the activity does not say a real model sees the full sequence');
assert(src.includes('if (added >= 4) ctx.done()'), 'activity still completes after four tokens');
assert(src.includes('does that guarantee its answer is true?'), 'reflection question is present');
assert(src.includes("data-reflect=\"no\""), 'No is an answer choice');
assert(!src.includes('data-reflect') || src.indexOf('ctx.done()') < src.indexOf('data-reflect="no"'), 'completion is not gated on the reflection');

if (failed) { console.error(failed + ' failed'); process.exit(1); }
console.log('All next-word checks passed');
