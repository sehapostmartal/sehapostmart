---
trigger: glob
globs: **/actions.ts
---

All server-side data mutations (create, update, delete) must be handled via Next.js Server Actions. Input must be validated on the server using a library like Zod before execution.
