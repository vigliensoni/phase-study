// ═══════════════════════════════════════════════════════════════════════════════
// CONFIG — named simulator setups, saved in the app's user-data folder.
// ═══════════════════════════════════════════════════════════════════════════════

const { app } = require('electron');
const fs = require('fs');
const path = require('path');

// link        the server link: the site's address (e.g. the Cloudflare tunnel),
//             or any page of it, optionally with ?room=ABCD ('' = none yet)
// count       how many simulated clients
// outputs     client number → { device, channels }: the device label it plays
//             to ('' = the default output) and its channels (null = as is,
//             [n] = channel n, [n, n + 1] = a stereo pair)
const DEFAULTS = {
  link: '', room: '', count: 0, outputs: {},
  conductor: { shown: true, width: 560 },
};

const file = () => path.join(app.getPath('userData'), 'simulator-setups.json');

function load() {
  return { ...DEFAULTS, outputs: {}, conductor: { ...DEFAULTS.conductor } };
}

function readPresets() {
  try {
    const parsed = JSON.parse(fs.readFileSync(file(), 'utf8'));
    if (!Array.isArray(parsed) || parsed.some(preset =>
      !preset || typeof preset.name !== 'string' || typeof preset.link !== 'string')) {
      throw new Error('Saved setups file has an invalid format');
    }
    return parsed;
  }
  catch (e) {
    if (e.code === 'ENOENT') return [];
    console.error('Could not load saved setups:', e.message);
    throw e;
  }
}

function listPresets() {
  return readPresets().map(preset => preset.name);
}

function savePreset(name, setup) {
  name = String(name || '').trim();
  if (!name || name.length > 60) throw new Error('Setup name must be 1–60 characters');
  if (!setup || typeof setup.link !== 'string' || !setup.link.trim()) {
    throw new Error('Load a server link before saving a setup');
  }
  const presets = readPresets();
  const saved = {
    name,
    link: setup.link,
    room: String(setup.room || ''),
    count: Math.max(0, Math.min(40, Number(setup.count) | 0)),
    outputs: setup.outputs && typeof setup.outputs === 'object' ? setup.outputs : {},
  };
  const existing = presets.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
  if (existing < 0) presets.push(saved);
  else presets[existing] = saved;

  try {
    fs.mkdirSync(app.getPath('userData'), { recursive: true });
    fs.writeFileSync(file(), JSON.stringify(presets, null, 2));
  } catch (e) {
    console.error('Could not save setup:', e.message);
    throw e;
  }
  return presets.map(preset => preset.name);
}

function getPreset(name) {
  const preset = readPresets().find(p => p.name === name);
  if (!preset) throw new Error('That saved setup could not be found');
  return preset;
}

module.exports = { DEFAULTS, load, listPresets, savePreset, getPreset };
