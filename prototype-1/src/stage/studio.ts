import * as THREE from 'three';

const lerp = THREE.MathUtils.lerp;

/** Lights, plus the softboxes that chrome and lacquer need something to reflect. */
export class Studio {
  readonly key = new THREE.SpotLight('#ffeeda', 1, 0, .42, .75, 0);
  readonly rim = new THREE.SpotLight('#fff3e6', 1, 0, .6, .9, 0);
  readonly fill = new THREE.HemisphereLight('#fff2e2', '#8a5a3c', .4);
  readonly target = new THREE.Object3D();
  private env = new THREE.Scene(); private boxes: { m: THREE.ShaderMaterial; bright: number; dark: number; tint: THREE.Color }[] = [];
  private shell = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
  /** half-angle of the key light once the stage is dark */
  cone = .36;
  /** dims every light at once: 0 is off */
  level = 1;
  private pmrem: THREE.PMREMGenerator; private rt?: THREE.WebGLRenderTarget; private lastTone = -1;

  constructor(renderer: THREE.WebGLRenderer, readonly scene: THREE.Scene, shadow = 2048) {
    this.pmrem = new THREE.PMREMGenerator(renderer);
    const { key, rim, fill, target } = this;
    key.castShadow = true; key.shadow.mapSize.set(shadow, shadow); key.shadow.camera.near = 4; key.shadow.camera.far = 60;
    key.shadow.bias = -.00035; key.shadow.normalBias = .012; key.shadow.radius = 5;
    key.target = target; rim.target = target;
    scene.add(key, rim, fill, target);
    this.env.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), this.shell));
    // `ramp` fades a box from one side to the other, which is what gives flat lacquer its sheen
    const box = (w: number, h: number, p: [number, number, number], bright: number, dark: number, tint: string, ramp = 0) => {
      const m = new THREE.ShaderMaterial({
        side: THREE.DoubleSide, transparent: ramp > 0, depthWrite: ramp === 0, uniforms: { c: { value: new THREE.Color() } },
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform vec3 c; varying vec2 vU; void main(){
          float e = smoothstep(0., .18, vU.x) * smoothstep(0., .18, 1. - vU.x) * smoothstep(0., .22, vU.y) * smoothstep(0., .22, 1. - vU.y);
          gl_FragColor = vec4(c, 1.); ${ramp ? 'gl_FragColor.a = e * pow(clamp(vU.x * .55 + vU.y * .55, 0., 1.), 2.2);' : ''} }`,
      });
      const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
      o.position.set(...p); o.lookAt(0, 0, 0); this.env.add(o); this.boxes.push({ m, bright, dark, tint: new THREE.Color(tint) });
    };
    box(16, 7, [-9, 13, 8], 7, 5.2, '#fff4e4');           // main softbox, up left
    box(3, 18, [15, 3, 4], 5, 4.4, '#eef6ff');            // tall strip, right
    box(2.2, 15, [-16, 1, -3], 4, 3.4, '#e6f1ff');        // edge strip, left
    box(20, 4, [2, 14, -13], 3, 2.2, '#ffffff');          // back bar, high enough to stay out of flat tops
    box(26, 20, [0, -14, 0], .7, .05, '#c98d5c');         // the floor's own bounce
    box(30, 26, [6, 5, 24], 2.6, 1.7, '#fff6ea', 1);      // big soft sheet behind the camera
  }

  aim(x: number, y: number, z: number) { this.target.position.set(x, y, z); }
  stale() { this.lastTone = -1; }

  /** 0 is a bright studio, 1 is a dark stage. */
  tone(t: number, room: THREE.MeshStandardMaterial, bright: THREE.Color, dark: THREE.Color) {
    const on = this.level;
    this.key.intensity = lerp(2.6, 4.2, t) * on; this.key.angle = lerp(.62, this.cone, t); this.key.penumbra = lerp(1, .85, t);
    this.rim.intensity = lerp(.4, .7, t) * on; this.fill.intensity = lerp(1.5, .05, t) * on;
    room.color.copy(bright).lerp(dark, t); room.envMapIntensity = lerp(.8, .05, t);
    this.scene.environmentIntensity = lerp(.9, .55, t) * on;
    if (Math.abs(t - this.lastTone) < .012) return;
    this.lastTone = t;
    this.shell.color.set('#ffe9d2').multiplyScalar(lerp(.62, .05, t));
    for (const b of this.boxes) b.m.uniforms.c.value.copy(b.tint).multiplyScalar(lerp(b.bright, b.dark, t));
    const next = this.pmrem.fromScene(this.env, .012, .1, 100);
    this.scene.environment = next.texture; this.rt?.dispose(); this.rt = next;
  }
}
