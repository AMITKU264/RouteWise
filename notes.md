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