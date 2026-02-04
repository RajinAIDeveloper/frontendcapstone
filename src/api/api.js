/**
 * Mocked "API" for the Little Lemon booking flow, based on the course exercise.
 * - `fetchAPI(isoDate)` returns available time slots for a given date.
 * - `submitAPI(formData)` simulates saving a booking.
 */

function seededRandom(seed) {
  // Simple deterministic PRNG (Park–Miller).
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

function isoToSeed(isoDate) {
  // isoDate: YYYY-MM-DD
  const [y, m, d] = isoDate.split("-").map((n) => Number(n));
  return y * 10000 + m * 100 + d;
}

export function fetchAPI(isoDate) {
  const rand = seededRandom(isoToSeed(isoDate));
  const all = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
  // Pick a realistic subset; always keep at least one time.
  const times = all.filter(() => rand() > 0.35);
  return times.length ? times : ["19:00"];
}

export async function submitAPI(formData) {
  // Artificial delay to mimic network latency.
  await new Promise((r) => setTimeout(r, 200));

  // Basic guard: reject if "date" or "time" missing.
  if (!formData?.date || !formData?.time) return false;

  // Small chance of failure to exercise error handling.
  const rand = seededRandom(isoToSeed(formData.date) + 7)();
  return rand > 0.08;
}

