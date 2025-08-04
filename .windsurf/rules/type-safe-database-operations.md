---
trigger: glob
globs: **/schema.ts,**/actions.ts
---

All database queries and mutations must be executed exclusively through the Drizzle ORM and its generated types. Raw SQL queries are forbidden.
