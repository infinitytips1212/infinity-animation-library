import * as THREE from 'three';
import WAVES from 'vanta/dist/vanta.waves.min';

let effect;

export function initVanta() {
  const target = document.querySelector('#vanta-bg');
  if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  effect = WAVES({
    el: target,
    THREE,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200,
    minWidth: 200,
    scale: 1,
    scaleMobile: 1,
    color: 0x30291b,
    shininess: 18,
    waveHeight: 12,
    waveSpeed: 0.55,
    zoom: 0.8
  });
}

export function destroyVanta() {
  effect?.destroy();
  effect = undefined;
}
