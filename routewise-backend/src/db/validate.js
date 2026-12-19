import db from "./database.js";

const timePattern = /^([01]\d|2[0-3]):[0-5]\d(\+\d)?$/;

function toMinutes(time) {
  const [clock, dayPart] = time.split("+");
  const [h, m] = clock.split(":").map(Number);
  const days = dayPart ? Number(dayPart) : 0;
  return days * 24 * 60 + h * 60 + m;
}

const trips = db.prepare("SELECT * FROM trips").all();
let problems = 0;

for (const t of trips) {
  let timesOk = true;

  for (const field of ["departure", "arrival"]) {
    if (!timePattern.test(t[field])) {
      console.log(`Trip ${t.id}: bad ${field} format "${t[field]}"`);
      problems++;
      timesOk = false;
    }
  }

  if (timesOk && toMinutes(t.arrival) <= toMinutes(t.departure)) {
    console.log(`Trip ${t.id}: arrival is not after departure (missing +1?)`);
    problems++;
  }

  if (t.from_id === t.to_id) {
    console.log(`Trip ${t.id}: starts and ends at the same station`);
    problems++;
  }

  if (t.cost <= 0) {
    console.log(`Trip ${t.id}: cost should be above 0`);
    problems++;
  }
}

console.log(
  problems === 0
    ? `All ${trips.length} trips look valid`
    : `${problems} problem(s) found`
);