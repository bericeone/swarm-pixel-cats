#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const REPO_ROOT = __dirname;
const PLUGIN_ID = 'swarm-pixel-cats';
const CONFIG_DIR = process.env.ANTIGRAVITY_CONFIG_DIR
  ? path.resolve(process.env.ANTIGRAVITY_CONFIG_DIR)
  : path.join(os.homedir(), '.gemini', 'config');
const DEST_DIR = path.join(CONFIG_DIR, 'plugins', PLUGIN_ID);

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function resolveNodeBin() {
  const ep = process.execPath;
  if (ep && /^node(\.exe)?$/i.test(path.basename(ep)) && fs.existsSync(ep)) {
    return ep.replace(/\\/g, '/');
  }
  return 'node';
}

fs.mkdirSync(DEST_DIR, { recursive: true });
fs.copyFileSync(path.join(REPO_ROOT, 'plugin.json'), path.join(DEST_DIR, 'plugin.json'));
copyDir(path.join(REPO_ROOT, 'assets'), path.join(DEST_DIR, 'assets'));
copyDir(path.join(REPO_ROOT, 'skills'), path.join(DEST_DIR, 'skills'));
copyDir(path.join(REPO_ROOT, 'sidecars'), path.join(DEST_DIR, 'sidecars'));

const sidecarJsonPath = path.join(DEST_DIR, 'sidecars', 'cat_swarm_board', 'sidecar.json');
const manifest = JSON.parse(fs.readFileSync(sidecarJsonPath, 'utf8'));
manifest.command = resolveNodeBin();
fs.writeFileSync(sidecarJsonPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log('[swarm-pixel-cats] Installed successfully to:', DEST_DIR);
console.log('  Sidecar pill: [Swarm 猫猫军团](sidecar://swarm-pixel-cats/cat_swarm_board/)');
