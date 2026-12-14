<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  currentSlot,
  formatLongDate,
  formatShortClock,
  isPastHour,
  isSlotHour,
  isWeekend,
  localDateString,
  shiftIsoDate,
} from '../../../src/domain/calendar.js';
import { hourSummary, isPatioHour, shortHourLabel } from '../../../src/domain/publicDay.js';
import { playlistFor } from '../../../src/domain/schedule.js';
import { christmasGreeting, decorationFor } from '../../../src/domain/season.js';
import { DEFAULT_SCREEN_CONFIG } from '../../../src/services/pantallesStorage.js';
import { useClock } from '../composables/useClock.js';
import { useKioskUpdates } from '../composables/useKioskUpdates.js';
import { usePageState } from '../composables/usePageState.js';
import { usePublicDay } from '../composables/usePublicDay.js';
import HourCard from './HourCard.vue';
import KioskHeader from './KioskHeader.vue';
import KioskToolbar from './KioskToolbar.vue';
import MediaView from './MediaView.vue';
import NoticeView from './NoticeView.vue';

const props = defineProps({
  config: { type: Object, required: true },
  configRevision: { type: Number, default: 0 },
  configLoading: { type: Boolean, default: false },
  // A la gestió, la pantalla és una vista prèvia de la vista que s'edita.
  previewViewId: { type: String, default: '' },
  queryCourse: { type: String, default: '' },
  queryDate: { type: String, default: '' },
  // ?decoracio=cap o ?decoracio=nadal a l'adreça de la pantalla (vegeu season.js).
  queryDecoration: { type: String, default: '' },
});

const IDLE_RESET_MS = 90_000;
const preview = computed(() => Boolean(props.previewViewId));
const { minute } = useClock();
const { online } = usePageState();

// Algú fa servir la pantalla: mentre toca, res no canvia sol (ni la vista ni
// el desplaçament). Al cap de 90 s sense tocar-la, tot torna a l'estat normal.
const interacting = ref(false);
const manualViewId = ref('');
const localDate = ref('');
let idleTimer = null;

function registerInteraction() {
  interacting.value = true;
  window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => {
    interacting.value = false;
    localDate.value = '';
    manualViewId.value = '';
  }, IDLE_RESET_MS);
}

// El quiosc real es posa al dia sol; la vista prèvia de la gestió, no.
if (!props.previewViewId) useKioskUpdates(computed(() => !interacting.value));

const today = computed(() => localDateString(minute.value));
const selectedCourse = computed(() => props.queryCourse || props.config.courseId || DEFAULT_SCREEN_CONFIG.courseId);

// A partir de les 15:00 (i el cap de setmana) es mostra el full del dia lectiu
// següent si ja està publicat: qui passa per la sala a la tarda ja veu el de demà.
// Amb una data fixada a l'adreça, mana aquella.
const SCHOOL_DAY_END = 15 * 60;
const upcomingDate = computed(() => {
  if (props.queryDate) return '';
  const now = minute.value;
  const weekend = now.getDay() === 0 || now.getDay() === 6;
  if (!weekend && now.getHours() * 60 + now.getMinutes() < SCHOOL_DAY_END) return '';
  let date = shiftIsoDate(today.value, 1);
  while (isWeekend(date)) date = shiftIsoDate(date, 1);
  return date;
});
const { day: upcomingDay } = usePublicDay(selectedCourse, upcomingDate);
const nextDayDate = computed(() => (upcomingDate.value && upcomingDay.value ? upcomingDate.value : ''));

const selectedDate = computed(() => localDate.value || props.queryDate || nextDayDate.value || today.value);
const scale = computed(() => props.config.scale ?? 100);
const viewingToday = computed(() => selectedDate.value === today.value);
// Només s'avisa quan algú ha canviat de dia a la pantalla, no amb una data fixada a l'adreça.
const browsingOtherDay = computed(() => Boolean(localDate.value) && !viewingToday.value);
const showingNextDay = computed(() => !localDate.value && Boolean(nextDayDate.value) && selectedDate.value === nextDayDate.value);
// Sense franja d'avís: la capçalera ja diu la data del full i l'etiqueta del rellotge,
// que és el de demà (o el del dia lectiu següent).
const weekdayFormatter = new Intl.DateTimeFormat('ca-ES', { weekday: 'long' });
const nextDayBadge = computed(() => {
  if (!showingNextDay.value) return '';
  if (nextDayDate.value === shiftIsoDate(today.value, 1)) return 'Full de demà';
  return `Full de ${weekdayFormatter.format(new Date(`${nextDayDate.value}T12:00:00`))}`;
});

function shiftDay(amount) {
  localDate.value = shiftIsoDate(selectedDate.value, amount);
  registerInteraction();
}

function returnToday() {
  localDate.value = today.value;
  registerInteraction();
}

// Vistes: les que toquen ara segons la programació, alternades o fixes.
const views = computed(() => (Array.isArray(props.config.views) ? props.config.views : []));
const playlist = computed(() => playlistFor(views.value, props.config.forcedViewId, minute.value));
const playlistKey = computed(() => playlist.value.map((view) => view.id).join('|'));
const rotationIndex = ref(0);
let rotationTimer = null;
const activeView = computed(() => {
  if (preview.value) return views.value.find((view) => view.id === props.previewViewId) || views.value[0] || null;
  const manual = playlist.value.find((view) => view.id === manualViewId.value);
  return manual || playlist.value[rotationIndex.value % Math.max(playlist.value.length, 1)] || null;
});
const viewType = computed(() => activeView.value?.type || 'guardies');
const switcherViews = computed(() => (preview.value ? [] : playlist.value.map(({ id, name }) => ({ id, name }))));

function selectView(id) {
  manualViewId.value = id;
  registerInteraction();
}

function scheduleRotation() {
  window.clearTimeout(rotationTimer);
  if (preview.value || interacting.value || playlist.value.length < 2) return;
  const seconds = Math.min(300, Math.max(5, Number(activeView.value?.duration) || 20));
  rotationTimer = window.setTimeout(() => {
    rotationIndex.value = (rotationIndex.value + 1) % playlist.value.length;
  }, seconds * 1000);
}
// Quan comença o acaba una programació, la vista nova surt de seguida.
watch(playlistKey, () => {
  rotationIndex.value = 0;
  manualViewId.value = '';
});
watch([playlistKey, rotationIndex, interacting, () => activeView.value?.duration], scheduleRotation, { immediate: true });

// Una configuració nova (des de la gestió) torna a començar la pantalla.
watch(() => props.configRevision, () => {
  rotationIndex.value = 0;
  manualViewId.value = '';
  localDate.value = '';
});

// Jornada publicada.
const { day, loading: dayLoading, error: dayError } = usePublicDay(selectedCourse, selectedDate);
const hours = computed(() => (Array.isArray(day.value?.hours) ? day.value.hours : []));
const outings = computed(() => (Array.isArray(day.value?.groupsOut) ? day.value.groupsOut : []));
// Avís general del dia que publica Guàrdies: es veu a totes les vistes.
const dayNotice = computed(() => String(day.value?.notice || '').trim());
const shortClock = computed(() => formatShortClock(minute.value));
const slot = computed(() => (viewingToday.value ? currentSlot(minute.value) : null));
const isCurrent = (hour) => isSlotHour(slot.value, hour.key);
const isPast = (hour) => viewingToday.value && isPastHour(minute.value, hour.key);
const sessions = computed(() => hours.value
  .filter((hour) => !isPatioHour(hour))
  .map((hour, index) => ({
    key: hour.key,
    label: shortHourLabel(hour, index),
    ...hourSummary(hour),
    current: isCurrent(hour),
    past: isPast(hour),
  })));
const ready = computed(() => !props.configLoading && !dayLoading.value);

// Decoració de Nadal (de l'1 de desembre al 7 de gener): garlanda fixa a dalt de tot,
// neu per tota la pantalla, estrella a la capçalera, estels al fons i, sense full, la
// salutació. La garlanda i la neu no es mouen amb el full: es veuen sempre.
const festive = computed(() => decorationFor(minute.value, props.queryDecoration) === 'nadal');
const decorated = computed(() => festive.value && (props.config.active || preview.value));
const greeting = computed(() => (festive.value ? christmasGreeting(minute.value) : null));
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

const scroller = ref(null);

// La barra porta un rellotge per quan es baixa pel full; mentre es veu el de la
// capçalera, no cal repetir-lo (i la barra cap en una sola filera).
const headerClockVisible = ref(true);
let clockObserver = null;
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return;
  clockObserver = new IntersectionObserver(([entry]) => {
    headerClockVisible.value = entry.isIntersecting && entry.intersectionRatio > 0.95;
  }, { threshold: [0, 0.95, 1] });
  const watchClock = () => {
    clockObserver.disconnect();
    const clock = scroller.value?.querySelector('.live-clock');
    if (clock) clockObserver.observe(clock);
    else headerClockVisible.value = false;
  };
  watchClock();
  watch(() => props.config.active, () => nextTick(watchClock));
});
function centerHour(key) {
  nextTick(() => {
    const card = Array.from(scroller.value?.querySelectorAll('.hour-card') || [])
      .find((element) => element.dataset.hourKey === String(key));
    card?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
  });
}

function jumpToHour(key) {
  registerInteraction();
  centerHour(key);
}

// La sessió actual es posa al centre, però mai mentre algú llegeix la pantalla.
function centerCurrentHour() {
  if (preview.value || interacting.value || viewType.value !== 'guardies' || !slot.value) return;
  const hour = hours.value.find(isCurrent);
  if (hour) centerHour(hour.key);
}
watch([() => slot.value?.key, day, viewType, interacting], centerCurrentHour);

onBeforeUnmount(() => {
  clockObserver?.disconnect();
  window.clearTimeout(idleTimer);
  window.clearTimeout(rotationTimer);
});
</script>

<template>
  <section
    ref="scroller"
    class="kiosk"
    :class="[config.theme === 'dark' ? 'dark' : 'light', { 'is-preview': preview, 'is-interacting': interacting, 'is-festive': decorated }]"
    :style="{ '--display-scale': scale / 100 }"
    aria-live="polite"
    @pointerdown.passive="registerInteraction"
    @wheel.passive="registerInteraction"
    @keydown="registerInteraction"
  >
    <template v-if="decorated">
      <div class="festive-lights" aria-hidden="true"></div>
      <div class="festive-snow" aria-hidden="true">
        <span
          v-for="(flake, index) in SNOWFLAKES"
          :key="index"
          :class="{ 'is-crystal': flake.crystal }"
          :style="{ left: flake.left, width: flake.size, height: flake.size, animationDuration: flake.duration, animationDelay: flake.delay, '--drift': flake.drift, '--spin': flake.spin }"
        ></span>
      </div>
    </template>
    <div class="kiosk-inner">
      <div v-if="!online" class="kiosk-banner is-offline">Sense connexió · es mostra la darrera informació disponible</div>

      <div v-if="!config.active && !preview" class="kiosk-state inactive-screen">
        <img src="/logo_IESJSB_nav.png" alt="IES Josep Sureda i Blanes" />
        <strong>Pantalla temporalment desactivada</strong>
      </div>

      <template v-else>
        <KioskHeader :title="activeView?.name || 'Pantalla informativa'" :screen-name="config.name" :date-label="formatLongDate(selectedDate)" :day-badge="viewType === 'guardies' ? nextDayBadge : ''" :reloadable="!preview" :festive="festive" />

        <div v-if="viewType === 'guardies' && browsingOtherDay" class="kiosk-banner other-day" role="status">
          <span>Estàs veient el full del <strong>{{ formatLongDate(selectedDate).toLowerCase() }}</strong></span>
          <button type="button" @click="returnToday">Torna a avui</button>
        </div>
        <KioskToolbar
          v-if="viewType === 'guardies' || switcherViews.length > 1"
          :day-controls="viewType === 'guardies'"
          :sessions="ready && day ? sessions : []"
          :outings="ready && day ? outings : []"
          :notice="viewType === 'guardies' && ready ? dayNotice : ''"
          :views="switcherViews"
          :active-view-id="activeView?.id || ''"
          :clock="!headerClockVisible"
          :class="{ 'is-stuck': !headerClockVisible }"
          @jump="jumpToHour"
          @shift-day="shiftDay"
          @select-view="selectView"
        />

        <p v-if="config.message" class="kiosk-banner screen-message">{{ config.message }}</p>
        <!-- Al full de guàrdies l'avís va a la barra fixa; a les altres vistes, aquí. -->
        <p v-if="viewType !== 'guardies' && ready && dayNotice" class="kiosk-day-notice is-banner" role="note">
          <span class="kiosk-day-notice-title">Avís del dia</span>
          <span class="kiosk-day-notice-text">{{ dayNotice }}</span>
        </p>

        <Transition name="view" mode="out-in" @after-enter="centerCurrentHour">
        <NoticeView v-if="viewType === 'text' && activeView" :key="`notice-${activeView.id}`" :view="activeView" />

        <MediaView v-else-if="viewType !== 'guardies' && activeView" :key="`media-${activeView.id}`" :view="activeView" />

        <section v-else-if="!ready" key="loading" class="kiosk-state">
          <span class="spinner" aria-hidden="true"></span>
          <strong>Carregant la jornada…</strong>
        </section>

        <!-- Sense full, la pantalla no queda buida: fa de rellotge. -->
        <section v-else-if="!day" :key="`no-day-${selectedDate}`" class="kiosk-state no-day">
          <img class="no-day-logo" src="/logo_IESJSB_nav.png" alt="" />
          <p v-if="greeting" class="festive-greeting">
            <span class="festive-greeting-title">{{ greeting.title }}</span>
            <span v-if="greeting.subtitle" class="festive-greeting-subtitle">{{ greeting.subtitle }}</span>
          </p>
          <time v-if="viewingToday" class="no-day-clock" :datetime="shortClock">{{ shortClock }}</time>
          <span class="no-day-date">{{ formatLongDate(selectedDate) }}</span>
          <strong>{{ dayError || (isWeekend(selectedDate) ? 'Dia no lectiu' : "No s'ha publicat el full de guàrdies d'aquest dia") }}</strong>
        </section>

        <div v-else :key="`day-${selectedDate}`" class="day-content">
          <HourCard v-for="(hour, index) in hours" :key="hour.key" :hour="hour" :index="index" :current="isCurrent(hour)" :past="isPast(hour)" />

        </div>
        </Transition>

        <footer class="kiosk-footer">
          <span class="connection-dot" :class="{ online }" aria-hidden="true"></span>
          <span>{{ online ? 'Actualització automàtica' : 'Sense connexió' }}</span>
        </footer>
      </template>
    </div>
  </section>
</template>
