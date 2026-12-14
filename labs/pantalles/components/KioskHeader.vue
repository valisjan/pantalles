<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { currentSlot, formatClock } from '../../../src/domain/calendar.js';
import { useClock } from '../composables/useClock.js';

const props = defineProps({
  title: { type: String, default: 'Pantalla informativa' },
  screenName: { type: String, default: '' },
  dateLabel: { type: String, default: '' },
  // «Full de demà»: a la tarda es mostra el full del dia lectiu següent. Va a l'etiqueta
  // del rellotge en lloc de «Fora de l'horari lectiu», sense una franja d'avís a part.
  dayBadge: { type: String, default: '' },
  // Mantenir premut el rellotge 3 s recarrega la pantalla (només al quiosc).
  reloadable: { type: Boolean, default: false },
  // Decoració de Nadal: estrella al logotip, garlanda a baix i neu dins la capçalera.
  festive: { type: Boolean, default: false },
});

// Flocs fixos (posició, mida, durada i retard): la neu és sempre igual i només CSS.
const SNOWFLAKES = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  size: `${3 + (index * 7) % 5}px`,
  duration: `${9 + (index * 5) % 7}s`,
  delay: `-${(index * 13) % 11}s`,
  drift: `${((index * 17) % 9) - 4}px`,
}));

const HOLD_TO_RELOAD_MS = 3000;
const pressing = ref(false);
const reloading = ref(false);
let holdTimer = null;

function startHold() {
  if (!props.reloadable || reloading.value) return;
  pressing.value = true;
  window.clearTimeout(holdTimer);
  holdTimer = window.setTimeout(() => {
    reloading.value = true;
    window.location.reload();
  }, HOLD_TO_RELOAD_MS);
}

function cancelHold() {
  if (reloading.value) return;
  pressing.value = false;
  window.clearTimeout(holdTimer);
}

onBeforeUnmount(() => window.clearTimeout(holdTimer));

// Només aquest component depèn del segon: la resta de la pantalla no es repinta.
const { now, minute } = useClock();
const time = computed(() => formatClock(now.value));
const session = computed(() => currentSlot(minute.value)?.label || props.dayBadge || 'Fora de l’horari lectiu');
</script>

<template>
  <header class="kiosk-header">
    <template v-if="festive">
      <div class="festive-snow" aria-hidden="true">
        <span
          v-for="(flake, index) in SNOWFLAKES"
          :key="index"
          :style="{ left: flake.left, width: flake.size, height: flake.size, animationDuration: flake.duration, animationDelay: flake.delay, '--drift': flake.drift }"
        ></span>
      </div>
      <div class="festive-garland" aria-hidden="true"></div>
    </template>
    <div class="kiosk-brand">
      <img src="/logo_IESJSB_nav.png" alt="IES Josep Sureda i Blanes" />
      <div>
        <span v-if="festive" class="festive-star" aria-hidden="true"></span>
        <span class="kiosk-kicker">{{ screenName || 'IES Josep Sureda i Blanes' }}</span>
        <h1>{{ title }}</h1>
      </div>
    </div>
    <div class="kiosk-when">
      <strong class="kiosk-date">{{ dateLabel }}</strong>
      <div
        class="live-clock"
        :class="{ 'is-holding': pressing, 'is-reloading': reloading }"
        :title="reloadable ? 'Mantén premut el rellotge 3 segons per recarregar la pantalla' : undefined"
        @pointerdown="startHold"
        @pointerup="cancelHold"
        @pointerleave="cancelHold"
        @pointercancel="cancelHold"
        @contextmenu.prevent
      >
        <span class="live-clock-session" :role="pressing ? 'status' : undefined">{{ pressing ? (reloading ? 'Recarregant…' : 'Mantén premut…') : session }}</span>
        <strong class="live-clock-time">{{ time }}</strong>
        <span v-if="reloadable" class="hold-progress" aria-hidden="true"><span></span></span>
      </div>
    </div>
  </header>
</template>
