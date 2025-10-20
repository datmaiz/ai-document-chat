---
applyTo: '**'
---

Provide project context and coding guidelines that AI should follow when generating code, answering questions, or reviewing changes.
Follow my available folder structure and file naming conventions.
Project Context:
This project is a web application built for serving AI. It named: 'AI Document Q&A System'. This web application allows users to upload documents and ask questions related to the content of those documents. The system uses advanced natural language processing techniques to understand and respond to user queries based on the uploaded documents. About the design, it follows Chat GPT UI design.

Requirements:

- Each page should be splited into components for better maintainability, and those components should be placed in a 'components' folder within the relevant page/feature folder. For example home page has a banner component, it should be located at 'src/components/home/banner.tsx' and export to index file.
- Components that are shared across multiple pages should be placed in a global 'components/commons' folder for example 'header', 'footer', 'product-card' and export to index file.
- Use lowercase for naming files and folders, with words separated by hyphens (e.g., 'user-profile.tsx', 'data-fetching.ts').
- Use type keyword to define type instead of interface keyword
- Follow React best practices, including using functional components and hooks.
- Write clean, readable code with proper indentation and spacing.
- Include comments where necessary to explain complex logic or decisions.
- Ensure that all code is tested and works as expected before finalizing any changes.
- After completing the task, mark it as done in 'tasks.md' file located in the '.github/instructions' folder.
