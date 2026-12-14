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

// Salutació de la pantalla sense full (vacances, cap de setmana): al gener, l'any que
// acaba de començar; la resta de dies, Nadal i l'any que ve.
export function christmasGreeting(date) {
  const year = date.getFullYear();
  if (date.getMonth() === 0) return { title: `Bon any ${year}`, subtitle: '' };
  return { title: 'Bon Nadal', subtitle: `i bon any ${year + 1}` };
}
