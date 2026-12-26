import { N8AOPostPass } from 'n8ao';
import { BlendFunction, BloomEffect, Effect, EffectComposer, EffectPass, NoiseEffect, RenderPass, SMAAEffect, SMAAPreset, ToneMappingEffect, ToneMappingMode, VignetteEffect } from 'postprocessing';
import * as THREE from 'three';
import { Guitar } from './guitar';
import { FINISHES, makeMaterials, type FinishId } from './materials';
import { Room } from './room';
import { Strings } from './strings';
import { Studio } from './studio';

export type Quality = 'high' | 'medium' | 'low';

/** The tremolo arm slackens the picture the way it slackens the strings: it sags in the middle. */
class SagEffect extends Effect {
  constructor() { super('SagEffect', 'uniform float sag; void mainUv(inout vec2 uv){ uv.y += sag * 4. * uv.x * (1. - uv.x); }', { uniforms: new Map([['sag', new THREE.Uniform(0)]]) }); }
  set value(v: number) { this.uniforms.get('sag')!.value = v; }
}

export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(30, 1, .8, 140);
  readonly room = new Room();
  readonly studio: Studio;
  readonly mats: ReturnType<typeof makeMaterials>;
  readonly bright = new THREE.Color(); readonly dark = new THREE.Color();
  readonly sag = new SagEffect();
  guitar!: Guitar; strings!: Strings;
  toneValue = .8; aoStrength = 1; width = 1; height = 1;
  private composer: EffectComposer; private ao?: N8AOPostPass;
  private bloom = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 1.15, luminanceSmoothing: .3, intensity: .42, radius: .7 });
  private vignette = new VignetteEffect({ darkness: .5, offset: .28 });

  constructor(readonly canvas: HTMLCanvasElement, finish: FinishId, readonly quality: Quality) {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    this.mats = makeMaterials(finish);
    this.studio = new Studio(r, this.scene, quality === 'high' ? 2048 : 1024);
    this.scene.add(this.room.mesh);
    this.composer = new EffectComposer(r, { frameBufferType: THREE.HalfFloatType, multisampling: quality === 'low' ? 0 : 4 });
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    if (quality !== 'low') {
      const ao = this.ao = new N8AOPostPass(this.scene, this.camera);
      ao.setQualityMode(quality === 'high' ? 'Medium' : 'Performance');
      Object.assign(ao.configuration, { aoRadius: .55, distanceFalloff: .6, intensity: 2.6, halfRes: quality !== 'high', gammaCorrection: false });
      ao.configuration.color.set('#140803'); this.composer.addPass(ao);
    }
    const grain = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY }); grain.blendMode.opacity.value = .055;
    this.composer.addPass(new EffectPass(this.camera, this.sag, ...(quality === 'low' ? [] : [this.bloom]), this.vignette, new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grain));
    this.composer.addPass(new EffectPass(this.camera, new SMAAEffect({ preset: SMAAPreset.MEDIUM })));
    this.setFinish(finish);
  }

  async load(base: string, onProgress?: (f: number) => void) {
    this.guitar = await Guitar.load(base, this.mats, onProgress);
    this.strings = new Strings(this.guitar.file.strings.map((s) => s.gauge_mm), this.mats.steel);
    this.scene.add(this.guitar.group, this.strings.mesh);
  }

  setFinish(id: FinishId) {
    this.mats.setFinish(id); this.bright.set(FINISHES[id].wall); this.dark.set(FINISHES[id].night); this.studio.stale(); this.tone(this.toneValue);
  }

  /** 0 is a bright studio, 1 is a dark stage. */
  tone(t: number) {
    this.toneValue = t; this.studio.tone(t, this.room.mat, this.bright, this.dark);
    this.vignette.darkness = THREE.MathUtils.lerp(.18, .6, t);
  }

  resize(w: number, h: number, dpr: number) {
    this.width = w; this.height = h; this.renderer.setPixelRatio(dpr); this.composer.setSize(w, h, false);
  }

  /** the soft shadows where pieces meet; they take about half of every frame */
  get contact() { return !!this.ao?.enabled; }
  set contact(on: boolean) { if (this.ao) this.ao.enabled = on; }

  render(dt: number) {
    if (this.ao) this.ao.configuration.intensity = 2.6 * this.aoStrength;
    this.renderer.info.reset(); this.composer.render(dt);
  }
}
