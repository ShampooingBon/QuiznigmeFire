import gsap from 'gsap';

export type MascotSeason = 'normal' | 'noel';

type FaceConfig = {
  image: string;
  // Coordonnées relevées sur les deux illustrations 1536 × 1536 fournies.
  eyes: { x: number; y: number; rx: number; ry: number }[];
  mouth: { x: number; y: number; rx: number; ry: number };
  fur: string;
  muzzle: string;
};

const CONFIG: Record<MascotSeason, FaceConfig> = {
  normal: {
    image: '/images/cat.png',
    eyes: [
      { x: 600, y: 470, rx: 100, ry: 88 },
      { x: 925, y: 470, rx: 100, ry: 88 }
    ],
    mouth: { x: 765, y: 610, rx: 112, ry: 55 },
    fur: '#ad743b',
    muzzle: '#fffaf0'
  },
  noel: {
    image: '/images/cat-noel.png',
    eyes: [
      { x: 600, y: 470, rx: 100, ry: 88 },
      { x: 925, y: 470, rx: 100, ry: 88 }
    ],
    mouth: { x: 765, y: 610, rx: 112, ry: 55 },
    fur: '#ad743b',
    muzzle: '#fffaf0'
  }
};

export class Mascot {
  private root: HTMLElement;
  private blinkLayers: SVGGElement[] = [];
  private mouthPatch!: SVGElement;
  private blinkTimer?: gsap.core.Tween;
  private talking = false;
  private destroyed = false;

  constructor(root: HTMLElement, season: MascotSeason = 'normal') {
    this.root = root;
    this.render(CONFIG[season]);
    this.scheduleBlink();
    this.float();
  }

  private render(config: FaceConfig) {
    const eyes = config.eyes.map((eye, index) => `
      <g class="blink-layer" data-eye="${index}">
        <ellipse class="lid-fill" cx="${eye.x}" cy="${eye.y}" rx="${eye.rx}" ry="${eye.ry}"
          fill="${config.fur}" />
        <path class="lid-line" d="M ${eye.x-eye.rx+8} ${eye.y}
          Q ${eye.x} ${eye.y+eye.ry*.58} ${eye.x+eye.rx-8} ${eye.y}"
          fill="none" stroke="#4b2b18" stroke-width="15" stroke-linecap="round"/>
      </g>`).join('');

    this.root.innerHTML = `
      <div class="mascot-frame">
        <img class="mascot-image" src="${config.image}" alt="Mascotte Quiznigme Fire" draggable="false">
        <svg class="mascot-overlay" viewBox="0 0 1536 1536" aria-hidden="true">
          <defs>
            <clipPath id="mouth-clip">
              <ellipse cx="${config.mouth.x}" cy="${config.mouth.y}"
                rx="${config.mouth.rx}" ry="${config.mouth.ry}"/>
            </clipPath>
          </defs>
          ${eyes}
          <ellipse class="mouth-patch" cx="${config.mouth.x}" cy="${config.mouth.y}"
            rx="${config.mouth.rx}" ry="${config.mouth.ry}" fill="${config.muzzle}"
            stroke="${config.muzzle}" stroke-width="5"/>
        </svg>
      </div>`;

    this.blinkLayers = [...this.root.querySelectorAll<SVGGElement>('.blink-layer')];
    gsap.set(this.blinkLayers, { scaleY: 0, transformOrigin: '50% 50%' });
    this.mouthPatch = this.root.querySelector('.mouth-patch')!;
    gsap.set(this.mouthPatch, { scaleY: 1, transformOrigin: '50% 50%' });
  }

  private scheduleBlink() {
    if (this.destroyed) return;
    this.blinkTimer = gsap.delayedCall(2.1 + Math.random() * 2.8, () => {
      const tl = gsap.timeline({ onComplete: () => this.scheduleBlink() });
      tl.to(this.blinkLayers, { scaleY: 1, duration: 0.075, ease: 'power1.in' })
        .to(this.blinkLayers, { scaleY: 0, duration: 0.13, ease: 'power1.out' });
      if (Math.random() < 0.22) {
        tl.to(this.blinkLayers, { scaleY: 1, duration: 0.07, delay: 0.08 })
          .to(this.blinkLayers, { scaleY: 0, duration: 0.12 });
      }
    });
  }

  private float() {
    const frame = this.root.querySelector('.mascot-frame');
    if (frame) gsap.to(frame, { y: -5, duration: 2.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }

  setTalking(value: boolean) {
    this.talking = value;
    gsap.to(this.mouthPatch, {
      scaleY: value ? 0.16 : 1,
      duration: value ? 0.11 : 0.18,
      ease: 'power2.out',
      overwrite: true
    });
  }

  async speak(text: string, target: HTMLElement, speed = 42) {
    target.textContent = '';
    this.setTalking(true);
    for (const char of text) {
      if (this.destroyed) return;
      target.textContent += char;
      await new Promise(resolve => setTimeout(resolve, /[.,!?]/.test(char) ? speed * 4 : speed));
    }
    this.setTalking(false);
  }

  destroy() {
    this.destroyed = true;
    this.blinkTimer?.kill();
    gsap.killTweensOf(this.root.querySelector('.mascot-frame'));
    gsap.killTweensOf(this.blinkLayers);
    gsap.killTweensOf(this.mouthPatch);
  }
}
