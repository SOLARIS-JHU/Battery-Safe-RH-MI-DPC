/**
 * Wrap the unchanged SOLARIS v13 SVG and exact v10-safe-battery updater.
 * Inputs are the original files saved beside this script.
 * No scientific geometry or numerical sequence is regenerated.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const here = join(root, 'research', 'abstract-source');
const svg = await readFile(join(here, 'graphical-abstract-static.svg'), 'utf8');
const source = await readFile(join(here, 'paper-abstracts-v13.js'), 'utf8');
const marker = '"v10-safe-battery":';
const start = source.indexOf(marker) + marker.length;
const end = source.indexOf('\n"v10-chiller":', start);
if (start < marker.length || end < start) throw new Error('Original updater markers not found.');
const updater = source.slice(start, end).trim().replace(/,$/, '');
const controller = `
(() => {
  'use strict';
  const svg = document.documentElement;
  const render = ${updater};
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let seconds = 2, running = false, frameId = 0, previous = null;
  function announce() {
    window.dispatchEvent(new CustomEvent('solaris-animation-state', {
      detail: {playing: running, reducedMotion: motion.matches, seconds}
    }));
  }
  function frame(timestamp) {
    if (!running) return;
    if (document.hidden) previous = null;
    else {
      if (previous !== null) seconds += Math.min(0.1, Math.max(0, (timestamp - previous) / 1000));
      previous = timestamp;
      render(svg, seconds);
    }
    frameId = requestAnimationFrame(frame);
  }
  function play() {
    if (motion.matches || running) return;
    running = true; previous = null;
    frameId = requestAnimationFrame(frame); announce();
  }
  function pause() {
    running = false; previous = null;
    cancelAnimationFrame(frameId); announce();
  }
  function restart() {
    seconds = 0; previous = null; render(svg, seconds);
    if (!motion.matches) play();
    announce();
  }
  motion.addEventListener('change', () => {if (motion.matches) pause(); announce();});
  window.SolarisBatteryAbstract = Object.freeze({
    play, pause, restart,
    isPlaying: () => running,
    reducedMotion: () => motion.matches,
    currentTime: () => seconds
  });
  render(svg, seconds);
  if (!motion.matches) play();
})();
`;
if (controller.includes(']]>')) throw new Error('Unexpected CDATA terminator.');
const animated = svg.replace(/<\/svg>\s*$/, '<script><![CDATA[' + controller + ']]></script></svg>');
await writeFile(join(root, 'static', 'figures', 'graphical-abstract-animated.svg'), animated);
console.log('Created graphical-abstract-animated.svg with exact original SVG geometry and updater.');
