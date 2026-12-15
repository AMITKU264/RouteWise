RouteWise Notes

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
- ## Day 3: Database design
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
