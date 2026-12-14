// Decoració de temporada del quiosc. La de Nadal s'activa sola cada any de l'1 de
// desembre al 7 de gener, tots dos inclosos. Amb ?decoracio=cap a l'adreça d'una pantalla
// no surt mai, i amb ?decoracio=nadal surt sempre (per veure-la fora de dates).
export function isChristmasSeason(date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 7);
}

export function decorationFor(date, override = '') {
  if (override === 'cap') return '';
  if (override === 'nadal') return 'nadal';
  return isChristmasSeason(date) ? 'nadal' : '';
}

// Figures de Nadal. El Pare Noel passa amb el trineu fins al dia de Nadal. Els Reis d'Orient
// surten l'1 de desembre i cada dia s'acosten una mica a l'estrella, com les figures del
// betlem, fins que hi arriben el 6 de gener (kings: 0 = acaben de sortir, 1 = ja hi són).
// Fora de dates, quan es força la decoració per provar-la, hi ha el trineu i els Reis a mig camí.
const KINGS_JOURNEY_DAYS = 36; // de l'1 de desembre al 6 de gener

export function christmasFigures(date) {
  if (!isChristmasSeason(date)) return { sleigh: true, kings: 0.5 };
  const january = date.getMonth() === 0;
  const departure = Date.UTC(date.getFullYear() - (january ? 1 : 0), 11, 1);
  const days = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - departure) / 86_400_000);
  return { sleigh: !january && date.getDate() <= 25, kings: Math.min(days / KINGS_JOURNEY_DAYS, 1) };
}

// Salutació de la pantalla sense full (vacances, cap de setmana): al gener, l'any que
// acaba de començar; la resta de dies, Nadal i l'any que ve.
export function christmasGreeting(date) {
  const year = date.getFullYear();
  if (date.getMonth() === 0) return { title: `Bon any ${year}`, subtitle: '' };
  return { title: 'Bon Nadal', subtitle: `i bon any ${year + 1}` };
}
