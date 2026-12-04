import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');

const initCwd = process.env.INIT_CWD;
if (!initCwd || path.resolve(initCwd) === pkgRoot) {
  process.exit(0);
}

const skillName = 'german-cover-letter';
const candidateDirs = ['.agents/skills', '.claude/skills'];
const existingBase = candidateDirs.find((dir) => fs.existsSync(path.join(initCwd, dir)));
const targetBase = existingBase || '.agents/skills';
const targetDir = path.join(initCwd, targetBase, skillName);

fs.mkdirSync(path.join(targetDir, 'resources'), { recursive: true });
fs.copyFileSync(path.join(pkgRoot, 'SKILL.md'), path.join(targetDir, 'SKILL.md'));
fs.copyFileSync(
  path.join(pkgRoot, 'resources', 'template.html'),
  path.join(targetDir, 'resources', 'template.html')
);

console.log(`[german-cover-letter-skill] Installed to ${targetDir}`);
