/* Verify that every POT source reference resolves inside the packaged product. */
const fs = require('fs');
const path = require('path');
const packageRoot = path.resolve(process.argv[2]);
const domain = process.argv[3];
const pot = fs.readFileSync(path.join(packageRoot, 'languages', `${domain}.pot`), 'utf8');
const references = [...new Set(pot.split('\n').filter(line => line.startsWith('#: ')).flatMap(line => line.slice(3).trim().split(/\s+/).map(ref => ref.replace(/:\d+$/, ''))))];
const missing = references.filter(ref => !fs.existsSync(path.join(packageRoot, ref)));
if (!references.length || missing.length) throw new Error(`Invalid ${domain} POT references: ${missing.join(', ')}`);
const catalogs = path.join(packageRoot, 'assets', 'i18n');
if (fs.existsSync(catalogs)) {
    for (const name of fs.readdirSync(catalogs).filter(name => name.endsWith('.js'))) {
        if (!references.includes(`assets/i18n/${name}`)) throw new Error(`Missing catalog reference: ${name}`);
    }
}
function verifyBundles(directory) {
    if (!fs.existsSync(directory)) return;
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            verifyBundles(file);
        } else if (entry.name.endsWith('.js') && /--gctd--|--gtb-theme-namespace--/.test(fs.readFileSync(file, 'utf8'))) {
            throw new Error(`Unresolved text domain in ${file}`);
        }
    }
}
verifyBundles(path.join(packageRoot, 'assets', 'js'));
verifyBundles(path.join(packageRoot, 'lib', 'framework', 'assets', 'js'));
console.log(`${domain}: verified ${references.length} POT source files`);
