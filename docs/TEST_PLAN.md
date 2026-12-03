# Test plan
| Area | Scenario | Expected |
|---|---|---|
| Queue | 3 people ahead × 15 min | 45 min |
| Utilization | 30 / 60 min | 50% |
| Booking | Overlapping facility slot | Conflict response |
| Auth | Missing bearer token | HTTP 401 |
| Admin | Student requests admin analytics | HTTP 403 |
Run `npm test` after backend build. Integration scenarios require a migrated local database. No test execution is claimed by this archive.