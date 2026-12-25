// Checks that every stream link gives sound and that the live page shows a
// programme for every station. Writes the problems to report.md, and the whole
// result to .github/last-check.md, which the workflow saves in the repository.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout as sleep } from 'node:timers/promises';
import vm from 'node:vm';

const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
const site = `https://${owner}.github.io/${repo}/`;
const chrome = process.env.CHROME || 'google-chrome';
const pause = Number(process.env.PAUSE_MS ?? 120000);
const results = new Map();            // the latest line for each link and station
const stations = vm.runInNewContext(readFileSync('stations.js', 'utf8') + ';STATIONS');

// Returns '' if the link sends audio, or else what is wrong.
async function streamProblem(link) {
  try {
    const reply = await fetch(link, { signal: AbortSignal.timeout(15000) });
    const type = reply.headers.get('content-type') || 'no type';
    if (!reply.ok || !/audio|mpegurl|ogg/i.test(type)) {
      await reply.body?.cancel();
      return `answered ${reply.status}, ${type}`;
    }
    let bytes = 0;
    for await (const part of reply.body) if ((bytes += part.length) > 20000) return '';
    return /mpegurl/i.test(type) && bytes ? '' : `stopped after ${bytes} bytes`;
  } catch (e) {
    return e.cause?.code || e.cause?.message || e.message;
  }
}

// Opens the real page in Chrome. Returns the stations without a programme.
async function withoutProgramme() {
  const { stdout } = await promisify(execFile)(chrome, ['--headless', '--no-sandbox', '--virtual-time-budget=20000',
    ...(process.env.HTTPS_PROXY ? [`--proxy-server=${process.env.HTTPS_PROXY}`] : []), '--dump-dom', site],
    { timeout: 60000, maxBuffer: 1e7 });
  const shown = new Map([...stdout.matchAll(/<span>([^<]*)<\/span><p>([^<]*)<\/p>/g)].map(m => [m[1], m[2]]));
  return stations.filter(s => {
    const text = shown.get(s.name) ?? 'station is not on the page';
    console.log(`programme  ${s.name}: ${text}`);
    results.set(`${s.name}: programme`, text || (s.programme ? 'nothing shown' : 'none for this station'));
    return !shown.has(s.name) || (s.programme && !shown.get(s.name));
  });
}

// A single failure can be a hiccup or a short gap: only what fails three times counts.
async function threeTimes(check) {
  let bad;
  for (let i = 0; i < 3; i++) {
    if (i) await sleep(pause);
    if (!(bad = await check()).length) break;
  }
  return bad;
}

const links = stations.flatMap(s => s.links.map((link, i) => ({ s, link, main: i === 0 })));
const [streams, programmes] = await Promise.all([
  threeTimes(async () => (await Promise.all(links.map(async l => {
    const problem = await streamProblem(l.link);
    console.log(`stream     ${l.link}: ${problem || 'ok'}`);
    results.set(`${l.s.name}: ${l.link}`, problem || 'ok');
    return { ...l, problem };
  }))).filter(l => l.problem)),
  threeTimes(() => withoutProgramme().catch(e => {
    console.log(`page       ${e.message.slice(0, 300)}`);
    return stations;
  })),
]);

const report = [
  ...streams.map(({ s, link, main, problem }) => `- **${s.name}**: the ${main ? 'main' : 'backup'} stream link does not work: \`${link}\` (${problem})`),
  ...programmes.map(s => `- **${s.name}**: the page shows no programme. The radio itself may still play.`),
].join('\n');
writeFileSync('report.md', report);
writeFileSync('.github/last-check.md', `# Last check: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC

${report || 'Everything works.'}

## Details

${[...results].sort().map(([what, result]) => `- ${what}: ${result}`).join('\n')}
`);
console.log(report ? `\nPROBLEMS\n${report}` : '\nEverything works.');
