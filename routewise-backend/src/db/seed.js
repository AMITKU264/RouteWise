import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import db from "./database.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "../../../data");

function readCsv(fileName) {
  const text = fs
    .readFileSync(path.join(dataDir, fileName), "utf-8")
    .replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  const headers = lines[0].split(",").map((h) => h.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const row = {};
    headers.forEach((header, i) => {
      row[header] = values[i];
    });
    return row;
  });
}

const stations = readCsv("stations.csv");
const trips = readCsv("trips.csv");
const transfers = readCsv("transfers.csv");

const insertStation = db.prepare(
  "INSERT INTO stations (id, name, city, type) VALUES (?, ?, ?, ?)"
);
const insertTrip = db.prepare(
  "INSERT INTO trips (id, from_id, to_id, mode, name, departure, arrival, cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
);
const insertTransfer = db.prepare(
  "INSERT INTO transfers (id, from_id, to_id, minutes, cost) VALUES (?, ?, ?, ?, ?)"
);

const seed = db.transaction(() => {
  db.exec("DELETE FROM transfers; DELETE FROM trips; DELETE FROM stations;");

  for (const s of stations) {
    insertStation.run(Number(s.id), s.name, s.city, s.type);
  }

  for (const t of trips) {
    insertTrip.run(
      Number(t.id),
      Number(t.from_id),
      Number(t.to_id),
      t.mode,
      t.name,
      t.departure,
      t.arrival,
      Number(t.cost)
    );
  }

  for (const tr of transfers) {
    insertTransfer.run(
      Number(tr.id),
      Number(tr.from_id),
      Number(tr.to_id),
      Number(tr.minutes),
      Number(tr.cost)
    );
  }
});

seed();

const count = (table) =>
  db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n;

console.log(
  `Seeded ${count("stations")} stations, ${count("trips")} trips and ${count("transfers")} transfers`
);