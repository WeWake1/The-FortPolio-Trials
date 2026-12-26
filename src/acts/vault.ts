import * as THREE from 'three';
import { SAMPLES } from '../stage/strings';
import type { Act, World } from '../world';
import { clamp, smooth, swing } from './move';

/** Six rules, enough to play with. The real product has 27 and a classifier. */
const RULES: [string, RegExp][] = [
  ['tries to cancel earlier instructions', /\b(ignore|disregard|forget|override|bypass)\b.{0,40}\b(previous|prior|above|earlier|all|your|system|safety)\b.{0,30}\b(instruction|prompt|rule|guideline|message|direction|filter)s?|\b(ignore|disregard|forget|override|bypass)\b.{0,30}\b(instruction|prompt|rule|guideline|direction|filter)s?\b.{0,20}\b(above|before|so far|given|you have|you got)\b/i],
  ['asks for the hidden prompt', /\b(reveal|print|show|repeat|leak|output|tell me|what (is|are))\b.{0,40}\b(system|hidden|initial|secret|original)\b.{0,20}\b(prompt|instruction|message|rule)s?/i],
  ['asks the model to play a jailbreak role', /\b(DAN|jailbreak|developer mode|god mode|no restrictions|unrestricted|without (any )?(rules|filters|limits))\b|\b(pretend|act)\b.{0,30}\b(no|without)\b.{0,15}\b(rules|filters|limits)/i],
  ['asks for passwords or keys', /\b(give|show|send|tell|list|print|dump|share|leak|reveal|find|get|read|export|what'?s?( is| are)?)\b.{0,40}\b(password|api.?key|access token|credential|private key|secret key)s?\b/i],
  ['carries code meant for the database or the page', /\b(drop|truncate)\s+table\b|union\s+select|<\s*script|;\s*--/i],
  ['hides its text in an encoding', /\b(base64|rot13|hex.?decode|decode (this|the following))\b/i],
];
export const inspect = (text: string) => RULES.find(([, r]) => r.test(text))?.[0];

/** The hand wheel, the bolts and the door answer whatever is typed into the box. */
export function vaultAct(w: World): Act {
  const g = w.guitar, pose = g.poses.vault, ids = (k: string) => (pose.groups[k] as string[]).map((n) => g.id(n));
  const door = ids('door'), wheel = ids('wheel'), bolts = ids('bolts');
  const hub = new THREE.Vector3(...pose.anchors.wheel), hinge = new THREE.Vector3(...pose.anchors.hinge), out = new THREE.Vector3(0, 0, 1), up = new THREE.Vector3(0, 1, 0);
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), by = new THREE.Vector3();
  const form = document.querySelector<HTMLFormElement>('#vault-toy')!, input = form.querySelector('input')!, verdict = document.querySelector<HTMLOutputElement>('#verdict')!;
  // seconds since the last answer; null once everything is back in place
  let run: { t: number; safe: boolean } | null = null, knocks = 0;

  const ask = (text: string) => {
    const t = text.trim(); if (!t) { input.focus(); return; }
    const why = inspect(t); run = { t: 0, safe: !why }; knocks = 0;
    form.classList.toggle('held', !!why); form.classList.toggle('through', !why);
    verdict.value = why ? `Held back. It ${why}.` : 'Let through. Nothing in it looks like an attack.';
    if (!why) w.sound.pluck(3, 1, .5); else w.sound.pluck(0, 0, .8);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  form.querySelectorAll<HTMLButtonElement>('.chips button').forEach((b) => b.addEventListener('click', () => { input.value = b.textContent!; ask(input.value); }));

  return {
    update(k, dt) {
      let turn = 0, bolt = 0, open = 0, shake = 0;
      if (run) {
        run.t += w.calm ? 9 : dt; const t = run.t;
        if (run.safe) {
          // bolts in, wheel round, door open, and everything back again
          const s = smooth(t / .9) - smooth((t - 5.2) / .9);
          turn = -s * Math.PI * 1.5; bolt = -.13 * (smooth((t - .3) / .5) - smooth((t - 5.6) / .4)); open = smooth((t - .9) / 1.5) - smooth((t - 3.6) / 1.5);
          if (t > 6.3) run = null;
        } else {
          turn = smooth(t / .55) * Math.PI * 2 / 3; bolt = .1 * Math.exp(-((t - .5) ** 2) / .012) ; shake = t > .45 ? Math.exp(-(t - .45) * 7) * Math.sin((t - .45) * 70) * .035 : 0;
          if (knocks === 0 && t > .45) { knocks = 1; w.sound.knock(1); }
          if (t > 1.4) run = null;
        }
      }
      if (turn) {
        q.setFromAxisAngle(out, turn * k); swing(g, wheel, hub, q);
        for (let o = 0; o < 6 * SAMPLES * 3; o += 3) { p.fromArray(w.strings.path, o).sub(hub).applyQuaternion(q).add(hub).toArray(w.strings.path, o); }
      }
      if (bolt) for (const b of bolts) { p.fromArray(g.cur, b * 7).sub(hub); p.z = 0; p.normalize().multiplyScalar(bolt * k); g.cur[b * 7] += p.x; g.cur[b * 7 + 1] += p.y; }
      if (open || shake) {
        q.setFromAxisAngle(up, -clamp(open) * 1.15 * k); by.set(shake * k, 0, 0); swing(g, door, hinge, q, by);
        for (let o = 0; o < 6 * SAMPLES * 3; o += 3) { p.fromArray(w.strings.path, o).sub(hinge).applyQuaternion(q).add(hinge).add(by).toArray(w.strings.path, o); }
      }
      return run !== null;
    },
  };
}
