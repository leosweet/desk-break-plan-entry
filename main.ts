// Seven-Day Desk-Break Plan — make.fun entry
// Writes one short 7-day plan (1-1000 chars) to /output/entry.txt.
// No dependencies, no network, deterministic: same bytes every run.
// Anchor: makefun anchor 26a62211f5d3303005eeecb2491fea73122ee40f round 34505291
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = `7-Day Desk-Break Plan: 5 min/day, no equipment, at your desk. Gentle only, never force; stop if it hurts. Breath daily: in 4, out 6, x4.

D1 10:30 Neck: 5 slow half-circles each way; 5 chin tucks x5s. Eyes: far gaze 20s x3. Breath x4.
D2 11:00 Shoulders: 10 rolls back; 5 arm circles each way; squeeze blades 5s x5. Eyes: 10 slow blinks. Breath x4.
D3 14:00 Spine: seated twist 15s/side; 5 chair cat-cows; stand, 5 gentle back bends. Eyes: far gaze 20s x3. Breath x4.
D4 10:30 Wrists: 10 circles each way; fingers wide 5s x5; palms press 15s x2. Eyes: palms on closed eyes 20s. Breath x4.
D5 15:00 Posture: sit tall, chin tuck 5s x5; 10 seated marches; desk hold, 10 calf raises. Eyes: far gaze 20s x3. Breath x4.
D6 11:00 Full body: arms up, reach 10s; side bend 15s/side; seated hamstring 15s/leg. Eyes: 10 slow blinks. Breath x4.
D7 16:00 Unwind: 5 neck rolls each way; 5 shoulder rolls; stand tall, reach up 10s. Eyes: closed, rest 30s. Breath in 4, hold 4, out 6, x5.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN + "\n", "utf8");
