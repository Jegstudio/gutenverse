const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { markSvnChanges, assertEqualFiles } = require('./release-wporg');

test('SVN staging handles added and deleted paths and verifies package content', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gutenverse-release-test-'));
  const repo = path.join(tmp, 'repository');
  const wc = path.join(tmp, 'working');
  const source = path.join(tmp, 'package');
  const exec = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'pipe' }).toString();
  try {
    exec('svnadmin', ['create', repo]);
    exec('svn', ['checkout', pathToFileURL(repo).href, wc]);
    fs.mkdirSync(path.join(wc, 'trunk'));
    fs.mkdirSync(path.join(wc, 'tags'));
    fs.writeFileSync(path.join(wc, 'trunk', 'old & file.txt'), 'old');
    exec('svn', ['add', 'trunk', 'tags'], wc);
    exec('svn', ['commit', '-m', 'initial'], wc);
    fs.unlinkSync(path.join(wc, 'trunk', 'old & file.txt'));
    fs.mkdirSync(path.join(wc, 'trunk', 'new folder'));
    fs.writeFileSync(path.join(wc, 'trunk', 'new folder', 'new.txt'), 'new');
    fs.writeFileSync(path.join(wc, 'trunk', 'generated.log'), 'generated');
    markSvnChanges('trunk', wc);
    const status = exec('svn', ['status', 'trunk'], wc);
    assert.match(status, /D\s+trunk\/old & file\.txt/);
    assert.match(status, /A\s+trunk\/new folder/);
    assert.match(status, /A\s+trunk\/generated\.log/);
    fs.mkdirSync(path.join(source, 'new folder'), { recursive: true });
    fs.writeFileSync(path.join(source, 'new folder', 'new.txt'), 'new');
    fs.writeFileSync(path.join(source, 'generated.log'), 'generated');
    assert.doesNotThrow(() => assertEqualFiles(source, path.join(wc, 'trunk')));
    fs.writeFileSync(path.join(source, 'new folder', 'new.txt'), 'different');
    assert.throws(() => assertEqualFiles(source, path.join(wc, 'trunk')), /berbeda/);
    fs.writeFileSync(path.join(source, 'new folder', 'new.txt'), 'new');
    exec('svn', ['copy', 'trunk', 'tags/3.3.3'], wc);
    markSvnChanges('tags/3.3.3', wc);
    assert.doesNotThrow(() => assertEqualFiles(source, path.join(wc, 'tags/3.3.3')));
    exec('svn', ['commit', 'trunk', 'tags/3.3.3', '-m', 'Release Gutenverse 3.3.3'], wc);
    assert.match(exec('svn', ['log', '-r', 'HEAD', pathToFileURL(repo).href]), /Release Gutenverse 3\.3\.3/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
