import './styles.css';
import { initVanta, destroyVanta } from './effects/vanta.js';
import { initLenis } from './motion/lenis.js';
import { initGsap } from './motion/gsap.js';

initVanta();
const destroyLenis = initLenis();
initGsap();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    destroyLenis();
    destroyVanta();
  });
}
