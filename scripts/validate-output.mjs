import { execFileSync } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const file = path.resolve(root, process.argv[2] || 'out/final-reel.mp4');
const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
const probe = JSON.parse(execFileSync(ffprobe, [
  '-v', 'error',
  '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,sample_rate,channels,duration',
  '-of', 'json', file,
], { encoding: 'utf8' }));

const video = probe.streams.find((stream) => stream.codec_type === 'video');
const audio = probe.streams.find((stream) => stream.codec_type === 'audio');
const checks = [
  ['H.264 video', video?.codec_name === 'h264'],
  ['1080 × 1920', video?.width === 1080 && video?.height === 1920],
  ['30 FPS', video?.r_frame_rate === '30/1'],
  ['yuv420p', video?.pix_fmt === 'yuv420p'],
  ['30.000 second video stream', Number(video?.duration) === 30],
  ['AAC audio', audio?.codec_name === 'aac'],
  ['48 kHz audio', Number(audio?.sample_rate) === 48000],
  ['Stereo audio', audio?.channels === 2],
  ['30.000 second container', Number(probe.format.duration) === 30],
];

let failed = false;
for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${label}`);
  if (!passed) failed = true;
}
if (failed) process.exit(1);
console.log(`Validated: ${file}`);
