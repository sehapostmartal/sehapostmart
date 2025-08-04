---
description: Creates a complete feature slice including Drizzle schema, Next.js route, page, actions file, and a form component.
---

When triggered with /create-feature [feature_name], execute the following steps:
1. Prompt for the Drizzle schema definition for the new feature.
2. Create or modify the relevant table in src/lib/db/schema.ts.
3. Create a new route directory under src/app/ (e.g., src/app/blog/[slug]/comments).
4. Create a page.tsx file with a basic React component structure.
5. Create an actions.ts file within the new route directory for server actions (e.g., addComment).
6. Create a new form component in src/components/forms/ (e.g., CommentForm.tsx) to handle user input.
7. Ask if the database needs to be migrated and seeded with new data.