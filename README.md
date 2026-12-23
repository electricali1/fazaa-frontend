# Fazaa (frontend)

Fazaa is a website where people in Bahrain post small tasks they need help with, like "design a 5V circuit for 5 BD" or "help me lift a sofa, 3 BD per hour". Other users apply to help. The task owner reviews the applicants and accepts or rejects them, then they talk on WhatsApp. After the task is done, both sides rate each other. Owners can be individuals or companies.

This repo is the **React app**. The API is in [Fazaa-backend](https://github.com/electricali1/Fazaa-backend).

**Live site:** https://fazaa-bh.netlify.app
**Live API:** https://fazaa-backend-sqr9.onrender.com

## Screenshots

| Page | Screenshot |
| --- | --- |
| Landing | _add screenshot_ |
| Browse tasks | _add screenshot_ |
| Task details | _add screenshot_ |
| Profile | _add screenshot_ |

## User stories

- As a guest, I want to browse and search tasks by keyword and category, so I can see what help is needed.
- As a user, I want to sign up as an individual or a company, so people know who is posting.
- As a task owner, I want to post a task with a price (per task or per hour), estimated time and number of helpers.
- As a task owner, I want to add a Google Maps link (or use my current location), so helpers know where to come.
- As a task owner, I want to edit, delete or mark my task as done.
- As a helper, I want to apply to a task with a message and an optional different price.
- As a task owner, I want to accept or reject applicants, and the task closes when it is full.
- As a helper, I want to see all my applications and their status, and withdraw if still pending.
- As a user, I want to contact the other side on WhatsApp after being accepted.
- As a user, I want to rate the other side after a task is done, and see ratings on profiles.
- As a user, I want notifications when someone applies, accepts or rejects me, or reviews me.

## Pages and routes

| Path | Page | Sign in needed? |
| --- | --- | --- |
| `/` | Landing: hero and category chips | No |
| `/sign-up`, `/sign-in` | Sign up and sign in | No |
| `/tasks` | Task list with search, filters and sort | No |
| `/tasks/new` | Post a task | Yes |
| `/tasks/:taskId` | Task details, apply, applicants, reviews | No |
| `/tasks/:taskId/edit` | Edit a task | Yes (owner) |
| `/my-tasks` | Tasks I posted | Yes |
| `/my-applications` | Tasks I applied to | Yes |
| `/profile/:userId` | Public profile with rating and reviews | No |
| `/profile/edit` | Edit my profile | Yes |
| `/notifications` | My notifications | Yes |
| `*` | Not found | No |

## Tech used

- React (Vite) and React Router
- Axios for API calls (all calls live in `src/services`)
- Plain CSS with theme variables in `src/index.css`
- JWT saved in `localStorage`; protected pages redirect to sign in
- Deployed on Netlify (`public/_redirects` makes page refresh work)

## Run it locally

1. Start the backend first (see the backend README).
2. Clone and install:

   ```bash
   git clone https://github.com/electricali1/fazaa-frontend.git
   cd fazaa-frontend
   npm install
   ```

3. Create a `.env` file:

   ```
   VITE_BACK_END_SERVER_URL=http://localhost:3000
   ```

   On Netlify, set the same key to the live API link in Site settings > Environment variables.

4. Run it:

   ```bash
   npm run dev
   ```

   Open http://localhost:5173.

## Future features

- In-app chat between the owner and the helper
- Sub-categories (Engineering > Electronics > Circuit design)
- Online payment with BenefitPay, holding the money until the task is done
- Map view for in-person tasks, and verified company badges

## Team

- **Mahdi** ([Mahdawi24](https://github.com/Mahdawi24)): app setup, layout and routing, auth pages, task list and search, task form and details, applications UI, profile and reviews, notifications UI, UI polish
- **Ali** ([electricali1](https://github.com/electricali1)): backend API, location feature, deployment
