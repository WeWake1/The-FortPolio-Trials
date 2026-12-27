import * as THREE from 'three';

const u = <T>(value: T) => ({ value });
/** Everything that more than one surface needs to know. Every material holds these same objects, so setting one here sets it everywhere. */
export const G = {
  uTime: u(0), /** beats since the music began */ uBeat: u(0), uEye: u(new THREE.Vector3()),
  /** 1 is just after sunset, 0 is night */
  uDusk: u(1),
  /** street lamps and shop lights, 0..1 */
  uLamp: u(1), /** the rest of the town: windows, shops and streets, 0..1 */ uTown: u(1), uFog: u(.0011),
  /** wet air above the jam, glowing with whatever is underneath it: 0 in the street, more from the sky */
  uMist: u(0),
  /** light lying on the ground, seen from straight above: what never moves, what does, and a sharper piece around the camera */
  uStill: u<THREE.Texture | null>(null), uStillAt: u(new THREE.Vector4(0, 0, 1, 1)), uGlow: u<THREE.Texture | null>(null), uGlowAt: u(new THREE.Vector4(0, 0, 1, 1)), uClose: u<THREE.Texture | null>(null), uCloseAt: u(new THREE.Vector4(0, 0, 1, 1)),
  /** two headlights: whoever's matters most at the moment, and our own while we follow somebody */
  uBeamAt: u([new THREE.Vector3(), new THREE.Vector3()]), uBeamTo: u([new THREE.Vector3(1, 0, 0), new THREE.Vector3(1, 0, 0)]), uBeam: u([new THREE.Color(0, 0, 0), new THREE.Color(0, 0, 0)]),
  /** 1 while the puddles are being drawn */
  uUpside: u(0),
};

export const NOISE = /* glsl */ `
  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ return n2(p) * .5 + n2(p * 2.03 + 7.) * .27 + n2(p * 4.1 + 3.) * .15 + n2(p * 8.3) * .08; }`;

/** The sky, worked out for any direction, and what it does to a surface. The sun has gone down at the end of the road (+x). */
export const LIGHT = /* glsl */ `
  uniform float uTime, uBeat, uDusk, uLamp, uTown, uFog, uMist, uUpside; uniform vec3 uEye, uBeamAt[2], uBeamTo[2], uBeam[2]; uniform sampler2D uStill, uGlow, uClose; uniform vec4 uStillAt, uGlowAt, uCloseAt;
  vec3 skyAt(vec3 d){
    float y = max(d.y, 0.), a = .5 + .5 * d.x / max(length(d.xz), 1e-3), a2 = a * a;
    vec3 zen = mix(vec3(.0030, .0046, .0150), vec3(.030, .042, .165), uDusk);
    vec3 band = mix(mix(vec3(.0085, .0085, .0250), vec3(.105, .075, .27), uDusk), mix(vec3(.026, .012, .034), vec3(.62, .150, .34), uDusk), a2);
    vec3 low = mix(mix(vec3(.021, .017, .034), vec3(.20, .125, .33), uDusk), mix(vec3(.098, .040, .046), vec3(1.75, .52, .165), uDusk), a2 * a);
    vec3 c = mix(mix(zen, band, exp(-y * 2.1)), low, exp(-y * 7.)); return c * (d.y < 0. ? mix(1., .16, smoothstep(0., .22, -d.y)) : 1.); }
  vec3 skyOn(vec3 n){
    vec3 up = skyAt(normalize(vec3(n.x * .55, .72 + .4 * n.y, n.z * .55))), side = skyAt(normalize(vec3(n.x, .16, n.z) + vec3(1e-3, 0., 0.)));
    return mix(side * .62, up * 1.5 + side * .2, .5 + .5 * n.y) * (1. + .7 * uDusk) + vec3(.115, .085, .125) * uDusk + vec3(.034, .024, .022) * uLamp + vec3(.013, .021, .056) * (1. - uDusk) * (.4 + .9 * max(n.y, 0.)); }
  vec3 mist(vec2 p){ vec2 b = (p - uGlowAt.xy) / uGlowAt.zw, e = abs(b - .5) * 2.; return uMist > 0. ? (textureLod(uGlow, b, 3.).rgb * .55 + textureLod(uGlow, b, 5.).rgb * .45) * uMist * smoothstep(1., .92, max(e.x, e.y)) : vec3(0.); }
  vec3 still(vec2 p){ vec2 a = (p - uStillAt.xy) / uStillAt.zw; return all(lessThan(abs(a - .5), vec2(.5))) ? textureLod(uStill, a, 0.).rgb * uLamp : vec3(0.); }
  vec4 pool(vec2 p){
    vec4 g = vec4(0.); vec2 b = (p - uGlowAt.xy) / uGlowAt.zw, c = (p - uCloseAt.xy) / uCloseAt.zw;
    vec2 e = abs(c - .5) * 2.; float k = 1. - smoothstep(.86, .98, max(e.x, e.y));
    if (k < 1. && all(lessThan(abs(b - .5), vec2(.5)))) g += textureLod(uGlow, b, 0.) * (1. - k);
    if (k > 0.) g += textureLod(uClose, c, 0.) * k; return g; }
  vec3 ray(int i, vec3 p, vec3 n){ vec3 l = p - uBeamAt[i]; float d = length(l); l /= d; return uBeam[i] * smoothstep(.80, .985, dot(l, uBeamTo[i])) * max(-dot(n, l), 0.) / (1. + d * d * .035); }
  vec3 beam(vec3 p, vec3 n){ return ray(0, p, n) + (uBeam[1].r > 0. ? ray(1, p, n) : vec3(0.)); }
  /** @param shut 0..1, how much of the surroundings can be seen from here */
  vec3 lit(vec3 alb, float rough, float metal, float shut, vec3 face, vec3 p){
    vec3 v = normalize(uEye - p); float into = min(dot(face, v), 0.); vec3 n = normalize(face - v * into * 1.02); float nv = clamp(dot(n, v), .03, 1.), graze = 1. - nv, graze2 = graze * graze;
    vec4 g = pool(p.xz + n.xz * 1.15); vec3 post = still(p.xz + n.xz * .5); float hug = exp(-max(p.y, 0.) * .9), dark = 1. - min(g.a, .9) * hug * (1. - .55 * max(n.y, 0.));
    // light from the road reaches a face from the side it looks towards, and gives up a few metres above the ground
    vec3 road = (g.rgb + post * .4) * exp(-max(p.y - .25, 0.) * 1.15) * (.55 + .3 * n.y) + post * (1. - smoothstep(6.6, 8.6, p.y)) * max(.34 + .62 * n.y, .06); g.rgb += post;
    vec3 one = ray(0, p, n), two = uBeam[1].r > 0. ? ray(1, p, n) : vec3(0.), on = (skyOn(n) * dark + road + one + two) * shut;
    vec3 f0 = mix(vec3(.04), alb, metal), F = f0 + (max(vec3(1. - rough), f0) - f0) * (graze2 * graze2 * graze), r = reflect(-v, n);
    float open = mix(smoothstep(-.12, .34, r.y), .8, rough * .6), gloss = (1. - rough) * (1. - rough); vec3 env = mix(skyOn(r), skyAt(r) * open, gloss) + g.rgb * exp(-max(p.y - .3, 0.) * 1.1) * (1. - smoothstep(-.3, .5, r.y)) * .5;
    vec3 ha = normalize(v - normalize(p - uBeamAt[0])), hb = normalize(v - normalize(p - uBeamAt[1])); float hard = mix(12., 220., gloss); vec3 glint = (one * pow(max(dot(n, ha), 0.), hard) + two * pow(max(dot(n, hb), 0.), hard)) * mix(.4, 9., gloss);
    return alb * (1. - metal) * on + F * (env * mix(shut, 1., .3) + glint) + mist(p.xz); }
  vec3 air(vec3 c, vec3 p){ vec3 d = p - uEye; float l = length(d); vec3 k = skyAt(normalize(vec3(d.x, max(d.y, 0.) * .35 + l * .015, d.z))); float thick = uFog * exp(-max(min(p.y, uEye.y), 0.) * .006); return mix(c, k * .82, 1. - exp(-l * thick)); }`;

const HEAD = 'precision highp float; precision highp int; precision highp sampler2D;\n', VIEW = 'uniform mat4 projectionMatrix, viewMatrix, modelMatrix;\n';
/** A material written by hand, with the shared light in it. */
export function paint(name: string, vert: string, frag: string, own: Record<string, THREE.IUniform> = {}, more: Partial<THREE.ShaderMaterialParameters> = {}) {
  return new THREE.RawShaderMaterial({ name, glslVersion: THREE.GLSL3, uniforms: { ...G, ...own }, vertexShader: HEAD + VIEW + vert, fragmentShader: `${HEAD}out vec4 o;\n${NOISE}${LIGHT}\n${frag}`, ...more });
}
/** Turning by `a` on the ground: 0 looks up the neck, a quarter turn looks south. */
export const TURN = 'vec2 turn(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }\n';
