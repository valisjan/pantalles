<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { christmasFigures } from '../../../src/domain/season.js';

// Decoració de Nadal de tota la pantalla, fixa (no es mou amb el full): la garlanda de
// dalt, la neu, el trineu del Pare Noel que passa de tant en tant i, a baix, els Reis
// d'Orient que cada dia arriben una mica més a prop de l'estrella. Les figures són siluetes
// d'un sol color (blau marí o daurat), mai vermelles ni verdes. Res no capta cap toc.
const props = defineProps({
  date: { type: Date, required: true },
});

const figures = computed(() => christmasFigures(props.date));

// Els Reis entren per l'esquerra i caminen, a pas de camell, fins al punt que toca avui
// (el CSS els hi col·loca); s'hi queden una estona, s'esvaeixen i tornen a començar.
const KINGS_SPEED = 35; // px per segon
const KINGS_REST_MS = 40_000;
const KINGS_FADE_MS = 2_000;
const kings = ref(null);
const kingsWalking = ref(false);
let kingsTimer = 0;
let kingsAnimation = null;
let unmounted = false;

function walkKings() {
  const element = kings.value;
  if (unmounted || !element?.animate) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const distance = element.getBoundingClientRect().right;
  kingsWalking.value = true;
  kingsAnimation = element.animate(
    [{ transform: `translateX(${-distance}px)` }, { transform: 'translateX(0)' }],
    { duration: (distance / KINGS_SPEED) * 1000, easing: 'linear' },
  );
  kingsAnimation.finished.then(() => {
    kingsWalking.value = false;
    kingsTimer = window.setTimeout(fadeKings, KINGS_REST_MS);
  }, () => {});
}

function fadeKings() {
  const element = kings.value;
  if (unmounted || !element) return;
  kingsAnimation = element.animate([{ opacity: 1 }, { opacity: 0 }], { duration: KINGS_FADE_MS, fill: 'forwards' });
  kingsAnimation.finished.then(() => {
    kingsAnimation.cancel();
    walkKings();
  }, () => {});
}

onMounted(walkKings);
onBeforeUnmount(() => {
  unmounted = true;
  window.clearTimeout(kingsTimer);
  kingsAnimation?.cancel();
});

// Flocs fixos (posició, mida, durada, retard, gir): la neu és sempre igual i només CSS.
// Un de cada tres és un cristall de neu; la resta, punts.
const SNOWFLAKES = Array.from({ length: 30 }, (_, index) => {
  const crystal = index % 3 === 0;
  return {
    crystal,
    left: `${(index * 37 + 7) % 100}%`,
    size: `${crystal ? 14 + (index * 5) % 9 : 5 + (index * 7) % 4}px`,
    duration: `${15 + (index * 7) % 11}s`,
    delay: `-${(index * 13) % 25}s`,
    drift: `${((index * 17) % 61) - 30}px`,
    spin: `${crystal ? (index % 2 ? 1 : -1) * (120 + (index * 11) % 120) : 0}deg`,
  };
});

const REINDEER = [
  { x: 122, y: 38, delay: '0s' },
  { x: 190, y: 33, delay: '-0.35s' },
];

// Els tres Reis, cadascun amb la seva corona i el seu regal.
const KINGS = [
  { x: 0, y: 0, crown: 'M-7.5 -77 L-7.5 -83 L-5 -80 L-3 -84 L-1 -80 L1.5 -83 L1.5 -77 Z', gift: 'M7 -65 h7 v6 h-7 Z M10.5 -65 v6', delay: '0s' },
  { x: 76, y: -2, crown: 'M-7 -77 L-6 -88 L-3 -83 L0 -88 L1 -77 Z', gift: 'M8 -66 Q8 -69 11 -69 Q14 -69 14 -66 L15 -60 H7 Z', delay: '-0.6s' },
  { x: 152, y: 0, crown: 'M-8.5 -78 Q-8.5 -83 -3 -83 Q2.5 -83 2.5 -78 Q2.5 -75 -3 -75 Q-8.5 -75 -8.5 -78 Z M-4 -82 L-3 -87 L-2 -82 Z', gift: 'M7 -65 h8 v6 h-8 Z M7 -63 h8', delay: '-1.2s' },
];
</script>

<template>
  <div class="festive-lights" aria-hidden="true"></div>
  <div class="festive-snow" aria-hidden="true">
    <span
      v-for="(flake, index) in SNOWFLAKES"
      :key="index"
      :class="{ 'is-crystal': flake.crystal }"
      :style="{ left: flake.left, width: flake.size, height: flake.size, animationDuration: flake.duration, animationDelay: flake.delay, '--drift': flake.drift, '--spin': flake.spin }"
    ></span>
  </div>

  <!-- El Pare Noel, amb el sac, i dos rens que volen: travessa la pantalla de tant en tant. -->
  <div v-if="figures.sleigh" class="festive-sleigh" aria-hidden="true">
    <svg viewBox="0 0 230 64" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 56 H58 Q70 56 70 46 Q70 40 64 42" fill="none" stroke-width="3" />
      <path d="M16 56 V49 M50 56 V49" fill="none" stroke-width="2.5" />
      <ellipse cx="19" cy="30" rx="9" ry="10" stroke="none" />
      <path d="M16 21 L19 17 L22 21" fill="none" stroke-width="2" />
      <path d="M8 50 Q2 32 7 27 Q13 24 15 32 Q17 38 26 38 H56 Q64 38 64 44 Q64 50 56 50 Z" stroke="none" />
      <path d="M28 39 Q28 22 38 20 Q47 20 47 30 L49 39 Z" stroke="none" />
      <circle cx="40" cy="15" r="5.5" stroke="none" />
      <ellipse cx="44.5" cy="19.5" rx="4" ry="5" stroke="none" />
      <path d="M35 12 L45.5 12 Q44 5 37 3 Q32 2 29 6 Q33 6.5 35 12 Z" stroke="none" />
      <circle cx="28.5" cy="6.5" r="2.6" stroke="none" />
      <path d="M42 27 L54 30" fill="none" stroke-width="4" />
      <path d="M54 30 Q95 40 135 35 L204 30" fill="none" stroke-width="1.2" />
      <g v-for="(deer, index) in REINDEER" :key="index" :transform="`translate(${deer.x} ${deer.y})`">
        <g class="festive-reindeer" :style="{ animationDelay: deer.delay }">
          <ellipse cx="0" cy="0" rx="15" ry="6.5" stroke="none" />
          <path d="M8 -3 Q14 -8 17 -15 L22 -13 Q18 -4 13 3 Z" stroke="none" />
          <ellipse cx="23" cy="-14" rx="6" ry="3.4" stroke="none" />
          <path d="M18 -17 L14 -21 L19.5 -18 Z" stroke="none" />
          <path d="M19 -17 Q17 -25 12 -29 M16 -23 L11 -23 M14 -26 L13 -31 M21 -17 Q22 -24 26 -28 M23 -22 L27 -22" fill="none" stroke-width="1.8" />
          <path d="M10 3 L17 7 L25 5 M7 4 L13 10 L21 11 M-10 3 L-18 8 L-27 7 M-7 4 L-14 10 L-22 13" fill="none" stroke-width="2.6" />
          <path d="M-14 -2 L-19 -6" fill="none" stroke-width="2" />
        </g>
      </g>
    </svg>
  </div>

  <!-- Els Reis d'Orient en camell: fins on arriben depèn del dia (season.js). -->
  <div
    ref="kings"
    class="festive-kings"
    :class="{ 'is-walking': kingsWalking }"
    aria-hidden="true"
    :style="{ '--kings-progress': figures.kings }"
  >
    <svg viewBox="-30 -92 234 95" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <g v-for="(king, index) in KINGS" :key="index" :transform="`translate(${king.x} ${king.y})`">
        <g class="festive-camel" :style="{ animationDelay: king.delay, '--step-delay': king.delay }">
          <path d="M-24 -34 Q-26 -44 -16 -46 Q-8 -60 4 -52 Q10 -48 14 -44 Q22 -42 22 -34 Q20 -26 10 -26 L-16 -26 Q-24 -26 -24 -34 Z" stroke="none" />
          <path d="M16 -42 Q26 -40 30 -48 Q32 -56 38 -58 Q44 -58 44 -54 L40 -52 Q36 -52 35 -46 Q32 -32 18 -30 Z" stroke="none" />
          <ellipse cx="41" cy="-56" rx="6" ry="3.5" stroke="none" />
          <path d="M36 -59 L35 -63 L38 -59.5 Z" stroke="none" />
          <!-- Potes: les del mateix costat van juntes, com caminen els camells. -->
          <path class="festive-leg" d="M-18 -28 L-19 -14 L-18 0" fill="none" stroke-width="3.2" />
          <path class="festive-leg" d="M8 -28 L9 -14 L8 0" fill="none" stroke-width="3.2" />
          <path class="festive-leg is-other" d="M-12 -28 L-11 -14 L-12 0" fill="none" stroke-width="3.2" />
          <path class="festive-leg is-other" d="M14 -28 L15 -14 L14 0" fill="none" stroke-width="3.2" />
          <path d="M-23 -38 Q-28 -32 -27 -26" fill="none" stroke-width="2" />
          <path d="M-11 -50 Q-9 -64 -3 -70 Q3 -64 4 -50 Z" stroke="none" />
          <path d="M-6 -68 Q-14 -63 -17 -52 L-10 -50 Z" stroke="none" />
          <circle cx="-3" cy="-73.5" r="4.2" stroke="none" />
          <path :d="king.crown" stroke="none" />
          <path d="M0 -62 L8 -61" fill="none" stroke-width="3" />
          <path :d="king.gift" stroke-width="1" />
        </g>
      </g>
    </svg>
  </div>
  <div class="festive-bethlehem" aria-hidden="true"></div>
</template>
