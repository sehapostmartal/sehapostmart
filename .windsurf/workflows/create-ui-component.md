---
description: Generates a new React component with TypeScript props and Tailwind CSS styling in the specified components directory.
---

When triggered with /create-component [component_name] [location], execute the following steps:
1. Prompt for the component's purpose and required props (with types).
2. Determine the correct location based on the [location] argument (ui, forms, shared, etc.).
3. Create a new file [ComponentName].tsx in the specified directory (e.g., src/components/ui/ProductCard.tsx).
4. Generate boilerplate React component code using TypeScript for props.
5. Use Tailwind CSS for styling, adhering to the project's design system.
6. Add basic Storybook stories or test files for the component.