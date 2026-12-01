#!/usr/bin/env node

// Build and publish an approved Free release. SVN works in an isolated checkout.
const { spawnSync, execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const readline = require('readline');

const root = path.resolve(__dirname, '..');
const svnUrl = 'https://plugins.svn.wordpress.org/gutenverse';
let workspace;

function run(command, args, cwd = root) {
  console.log(`\n> ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} gagal (exit ${result.status}).`);
}

function read(command, args, cwd = root) {
  return execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
}

function requireMatch(text, pattern, label) {
  const match = text.match(pattern);
  if (!match) throw new Error(`${label} tidak ditemukan atau tidak valid.`);
  return match[1];
}

function decodeXml(value) {
  return value.replace(/&#x([\da-f]+);|&#(\d+);|&(amp|quot|apos|lt|gt);/gi, (_, hex, dec, named) => {
    if (hex || dec) return String.fromCodePoint(parseInt(hex || dec, hex ? 16 : 10));
    return { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' }[named.toLowerCase()];
  });
}

function markSvnChanges(target, cwd) {
  // XML avoids ambiguity in paths containing spaces. Only the isolated checkout is touched.
  let xml = read('svn', ['status', '--xml', target], cwd);
  const entries = [...xml.matchAll(/<entry\s+path="([^"]+)"\s*>\s*<wc-status\b([^>]*)/g)];
  const missing = entries.filter((entry) => /\bitem="missing"/.test(entry[2]));
  for (const entry of missing) run('svn', ['delete', '--force', '--', decodeXml(entry[1])], cwd);
  run('svn', ['add', '--force', '--no-ignore', '--', target], cwd);
  xml = read('svn', ['status', '--xml', '--no-ignore', target], cwd);
  if (/\bitem="(?:missing|unversioned|ignored|conflicted|obstructed|incomplete)"/.test(xml)) {
    throw new Error(`Status SVN ${target} belum siap; periksa working copy.`);
  }
}

function assertEqualFiles(source, target) {
  const output = read('rsync', ['-rcn', '--delete', '--exclude=.svn', '--out-format=%n', `${source}/`, `${target}/`]);
  if (output) throw new Error(`Isi SVN berbeda dari ZIP:\n${output}`);
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (answer) => { rl.close(); resolve(answer.trim()); }));
}

async function main() {
  if (process.argv.slice(2).includes('--help')) {
    console.log('pnpm run release:wporg — build, siapkan, tinjau, dan publikasikan Gutenverse. Lihat WORDPRESS-ORG-RELEASE.md.');
    return;
  }
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error('Jalankan di terminal interaktif untuk review dan autentikasi SVN.');
  if (process.argv.length > 2) throw new Error('Argumen tidak dikenal. Gunakan --help.');
  if (read('git', ['status', '--porcelain', '--untracked-files=normal'])) {
    throw new Error('Checkout Git tidak bersih, termasuk submodule. Review dan commit kandidat sebelum rilis.');
  }
  const header = fs.readFileSync(path.join(root, 'gutenverse/gutenverse.php'), 'utf8');
  const readme = fs.readFileSync(path.join(root, 'gutenverse/readme.txt'), 'utf8');
  const version = requireMatch(header, /^\s*\*\s*Version:\s*(\d+\.\d+\.\d+)\s*$/m, 'Version');
  const constant = requireMatch(header, /define\(\s*['"]GUTENVERSE_VERSION['"]\s*,\s*['"]([^'"]+)['"]\s*\)/, 'GUTENVERSE_VERSION');
  const stable = requireMatch(readme, /^Stable tag:\s*(\S+)\s*$/m, 'Stable tag');
  if (version !== constant || version !== stable) throw new Error('Version, konstanta, dan Stable tag harus sama.');
  if (!readme.includes(`= ${version} `) && !readme.includes(`= ${version} =`)) throw new Error('Changelog versi rilis tidak ditemukan.');

  console.log(`Gutenverse Core: ${read('git', ['-C', 'gutenverse-core', 'rev-parse', 'HEAD'])}`);
  const tags = read('svn', ['list', `${svnUrl}/tags`]);
  if (tags.split('\n').includes(`${version}/`)) throw new Error(`Tag ${version} sudah ada; jangan menimpa rilis.`);
  console.log(`\nKandidat ${version}; Git ${read('git', ['rev-parse', 'HEAD'])}.`);
  run('pnpm', ['run', 'production']);
  const zip = path.join(root, 'release/gutenverse.zip');
  run('unzip', ['-tq', zip]);
  const names = read('unzip', ['-Z1', zip]).split('\n');
  for (const name of names) {
    const parts = name.split('/');
    if (parts[0] !== 'gutenverse' || parts.includes('..') || parts.includes('.git') || parts.includes('node_modules') || parts.includes('.env') || /(^|\/)HANDOVER[^/]*\.md$/i.test(name)) {
      throw new Error(`Isi ZIP tidak diperbolehkan: ${name}`);
    }
  }
  for (const required of ['lib/autoload.php', 'lib/framework/bootstrap.php', 'assets/js/blocks.js', 'assets/js/frontend/accordion.js']) {
    if (!names.includes(`gutenverse/${required}`)) throw new Error(`ZIP tidak memuat ${required}.`);
  }
  const digest = crypto.createHash('sha256').update(fs.readFileSync(zip)).digest('hex');
  const zipHeader = read('unzip', ['-p', zip, 'gutenverse/gutenverse.php']);
  const zipReadme = read('unzip', ['-p', zip, 'gutenverse/readme.txt']);
  if (!zipHeader.includes(`Version: ${version}`) || !zipReadme.includes(`Stable tag: ${version}`)) throw new Error('Versi ZIP tidak sesuai source.');
  console.log(`ZIP: ${zip}\nSHA-256: ${digest}`);

  workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'gutenverse-wporg-release-'));
  const extract = path.join(workspace, 'extract');
  const wc = path.join(workspace, 'svn');
  fs.mkdirSync(extract);
  run('unzip', ['-q', zip, '-d', extract]);
  const source = path.join(extract, 'gutenverse');
  if (!fs.existsSync(path.join(source, 'gutenverse.php'))) throw new Error('Struktur ZIP tidak valid.');
  run('svn', ['checkout', '--depth', 'immediates', svnUrl, wc]);
  run('svn', ['update', '--set-depth', 'infinity', 'trunk'], wc);
  run('rsync', ['-rc', '--delete', '--exclude=.svn', `${source}/`, 'trunk/'], wc);
  markSvnChanges('trunk', wc);
  run('svn', ['copy', 'trunk', `tags/${version}`], wc);
  run('rsync', ['-rc', '--delete', '--exclude=.svn', `${source}/`, `tags/${version}/`], wc);
  markSvnChanges(`tags/${version}`, wc);
  assertEqualFiles(source, path.join(wc, 'trunk'));
  assertEqualFiles(source, path.join(wc, 'tags', version));
  run('svn', ['status'], wc);
  console.log(`\nWorking copy untuk review: ${wc}\nTinjau juga: svn diff ${path.join(wc, 'trunk')}`);
  console.log('Pastikan QA install/upgrade, keamanan, reviewer, isi ZIP, dan versi telah disetujui.');
  if (await ask(`Ketik RELEASE ${version} untuk memublikasikan, atau Enter untuk batal: `) !== `RELEASE ${version}`) {
    console.log('Dibatalkan. Tidak ada commit SVN.');
    return;
  }
  const username = await ask('Username WordPress.org (Enter untuk memakai kredensial SVN tersimpan): ');
  const credentials = username ? ['--username', username] : [];
  // SVN prompts for credentials itself; passwords are never passed as arguments.
  run('svn', ['commit', 'trunk', `tags/${version}`, '-m', `Release Gutenverse ${version}`, ...credentials], wc);
  console.log(`\nSVN selesai. Verifikasi https://wordpress.org/plugins/gutenverse/ dan unduh ZIP resmi ${version}; release confirmation mungkin diperlukan.`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`\nRilis berhenti: ${error.message}`);
    if (workspace) console.error(`Working copy dipertahankan: ${workspace}. Jika tag sudah ter-commit, periksa SVN sebelum mencoba ulang.`);
    process.exitCode = 1;
  });
}

module.exports = { markSvnChanges, assertEqualFiles };
