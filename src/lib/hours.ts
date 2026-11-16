// Working hours, Sarajevo time. day: 0 = Sunday. Open/close are whole hours.
const SCHEDULE: Record<number, [open: number, close: number]> = {
  1: [9, 16],
  2: [9, 20],
  3: [9, 16],
  4: [9, 20],
  5: [9, 16],
};

/** The same hours as text, for every place on the site that lists them. */
export const hours = [
  { days: 'Pon / Sri / Pet', time: '09:00 - 16:00' },
  { days: 'Uto / Čet', time: '09:00 - 20:00' },
] as const;

const DAY_NAMES = ['nedjelju', 'ponedjeljak', 'utorak', 'srijedu', 'četvrtak', 'petak', 'subotu'];
const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;

export function workStatus(day: number, hour: number) {
  const today = SCHEDULE[day];
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Sada otvoreno, do ${pad(today[1])}` };
  if (today && hour < today[0]) return { open: false, text: `Zatvoreno, otvaramo danas u ${pad(today[0])}` };
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (SCHEDULE[next]) {
      const when = i === 1 ? 'sutra' : `u ${DAY_NAMES[next]}`;
      return { open: false, text: `Zatvoreno, otvaramo ${when} u ${pad(SCHEDULE[next][0])}` };
    }
  }
  return { open: false, text: 'Zatvoreno' };
}

export function sarajevoNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Sarajevo',
      weekday: 'short',
      hour: 'numeric',
      hourCycle: 'h23',
      year: 'numeric',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return {
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday),
    hour: Number(parts.hour),
    year: Number(parts.year),
  };
}
