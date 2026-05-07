# MyDIGITAL CV Demo

Monorepo scaffold for a protected CV demo app.

## Structure

- `apps/backend` - Payload CMS admin + API backed by PostgreSQL/Supabase
- `apps/frontend` - Next.js + Tailwind frontend that requires login before showing the CV

## What is included

- Payload collections for users, categories, and CV articles
- Frontend login flow and protected CV page scaffold
- Environment variable examples for local development and deployment

## Next steps

1. Install dependencies in both apps.
2. Connect the backend to a Supabase PostgreSQL database.
3. Create the first admin user and frontend user in Payload.
4. Wire the frontend login form to the backend auth endpoint.
5. Add real CV content into categories and articles.
