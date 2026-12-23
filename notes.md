# RouteWise Notes

## Day 1: Project setup
- Built: Express server with a /api/health route, and a React app.
- Problem: PowerShell blocked npm ("running scripts is disabled").
- Fix: ran `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.
- Problem: a Java Spring Boot folder was inside my backend, so I deleted it
  because this project uses Node.js.

## Day 2: Data
- Built: stations.csv and trips.csv with real train timings.
- Learned: overnight trips need +1 on the arrival time.
- Mistake I made: I marked a train as a flight, and the times were not in HH:MM format.

## Day 3: Database design
1. Why two tables (stations and trips)?
   Your answer here.
2. What does the foreign key protect me from?
   Your answer here.
3. Why is storing time as text a problem?
   Your answer here.

## Day 4: Creating the database
1. What does db.exec(schema) do?
   Your answer here.
2. Why do I need foreign_keys = ON in SQLite?
   Your answer here.
3. Why don't I commit routewise.db to Git?
   Your answer here.
   ## Day 5: Seeding the Database from csv
   **What I built**
A seed script (`src/db/seed.js`) that reads `stations.csv` and `trips.csv`
and inserts every row into the SQLite tables. I run it with `npm run db:seed`.

**1. Why do I use db.transaction?**
A transaction treats all the inserts as one unit. If any insert fails,
nothing is saved, so the database never ends up half-loaded with bad data.

**2. What is a prepared statement and why does it matter?**
It's an SQL statement with `?` placeholders that get filled in separately
(`db.prepare(...).run(values)`). The values are never glued into the SQL
text, which prevents SQL injection and is faster when the statement runs
many times.

**3. What happened with a wrong station id?**
When I set a `to_id` to 99, a station that doesn't exist, SQLite rejected
it with "FOREIGN KEY constraint failed". The foreign key from Day 3 stopped
a trip from pointing to a missing station. (Write what you actually saw.)

**Bugs I fixed**
- The script said "no such file" because my file was named `station.csv`,
  but the script looked for `stations.csv`. I renamed it.
- It then failed with "NOT NULL constraint failed: trips.from_id". My CSV
  had the header line twice, so the second header became a data row and
  `Number("from_id")` gave NaN. I deleted the duplicate line.

**Git lessons**
- My commit included my Python practice files. I undid it with
  `git reset --soft`, added the folders to `.gitignore`, and used
  `git rm --cached` to stop tracking files already committed.
- My push was rejected because GitHub had a commit I didn't have (a README
  edit). I fixed it with `git pull --rebase origin main`, then pushed.
  **3. What happened with a wrong station id?**
I changed to_id to 99 in trips.csv and ran the seed. The error was
"_foreign constraint failed__". This happened because station 99 doesnt exist in station table__. After I changed it back, _it statrted working__.
## Week 1 Review

**1. Primary key and foreign key**
A primary key uniquely identifies a row in a table. In RouteWise, `stations.id`
is the primary key, so no two stations share an id. A foreign key is a column
that points to a primary key in another table. `trips.from_id` and `trips.to_id`
point to `stations.id`, so a trip can only connect stations that exist.

**2. Why foreign_keys = ON in SQLite**
SQLite doesn't enforce foreign keys unless you turn them on for each
connection. I set `db.pragma("foreign_keys = ON")` in database.js. Without it,
a trip to a non-existent station (like to_id 99) would be saved silently.

**3. What db.transaction guarantees**
All the statements inside succeed together or none of them are saved. If one
insert fails, the whole seed rolls back, so the database is never half-loaded.

**4. Why minutes instead of text times**
Comparing times as text gives wrong answers. As text, "08:00+1" is smaller than
"23:30" (because "0" comes before "2"), even though it is the next morning.
"9:05" is also bigger than "10:40" as text. Converting to minutes since
midnight of day 0 (08:00+1 becomes 1920) lets me compare, add and subtract times
correctly, which the routing algorithm needs for layovers.

**5. What a transfer is and why it's a separate table**
A transfer is moving between two stations in the same area, such as a bus
stand to a railway station, with no timetable, just a duration in minutes and a
cost. It's separate from trips because a trip has fixed departure and arrival
times, and a transfer doesn't. The routing graph needs both kinds of edges.

## Bug stories

**Bug 1: duplicate CSV header**
The seed failed with "NOT NULL constraint failed: trips.from_id". My trips.csv
had the header line twice, so the second header was read as a data row, and
Number("from_id") became NaN. I deleted the duplicate line.

**Bug 2: transfers.csv in the wrong folder**
The seed said "no such file" and, later, the transfers table had 0 rows even
though the script ran without errors. The file was in routewise-backend/data
instead of the root data folder, and my seed loop was also missing. I found it
with `dir`, removed the stray copy, and checked row counts with SQL. Lesson: no
error doesn't mean it worked, so count the rows.

**Bug 3: empty cost and one-digit hours**
The seed failed with "NOT NULL constraint failed: trips.cost" because a trip
had no fare. My validator then reported "8:30+1" and "7:10" as bad formats
because hours need two digits. I filled in the fare and fixed the times to
08:30+1 and 07:10. Lesson: constraints and a validator catch bad data before it
reaches the routing algorithm.