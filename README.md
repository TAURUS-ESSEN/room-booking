# Room Booking with an AI Assistant

[Live demo](https://room-booking-kappa-liard.vercel.app)

A portfolio project for finding and booking meeting rooms. Describe a meeting in chat and the AI assistant checks room availability in Supabase through OpenAI tool calling. You can also browse rooms and book from the catalog.

## AI room booking assistant

> Find me a room for six people next Tuesday at 10:00 UTC for two hours.

The assistant asks for missing details and searches for available rooms. Pick one of the results by name to get a booking card with the date, time, duration, and total price. Signed-in users can confirm the reservation directly from that card.

## What you can do

- Find rooms by date, time, duration, capacity, equipment, and hourly price.
- View room photos, availability, and the total before booking.
- Sign in with an existing account or use one-click demo sign-in when configured.
- Review and cancel upcoming bookings in **My bookings**.

The booking calendar uses UTC. Rooms are open Monday through Friday from 08:00 to 18:00. Prices are displayed in EUR. The app does not process payments.

## Run locally

Use Node.js 24 and npm. The app uses Next.js, TypeScript, Tailwind CSS, Supabase, and the OpenAI Responses API.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` before starting the server, then open [http://localhost:3000](http://localhost:3000).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key for sessions and database access under RLS |
| `OPENAI_API_KEY` | Server-side key for the assistant |
| `DEMO_ACCOUNT_EMAIL`, `DEMO_ACCOUNT_PASSWORD` | Optional credentials for an existing Supabase Auth demo user. Set both to show the demo button. |

### Database and seed data

Local development currently requires a Supabase project with the app schema already installed. The repository includes room data, but it does not yet include a complete database migration. A fresh Supabase project needs the `rooms` and `bookings` tables, row-level security policies, and the `search_available_rooms` and `get_room_busy_intervals` functions. Booking policies must restrict reads and changes to the owner, and the database must prevent overlapping confirmed bookings.

Once the schema is in place, run [public/rooms.seed.sql](public/rooms.seed.sql) to add the sample rooms. It uses fixed IDs and preserves existing rows on reruns. Photos are served from `public/rooms/`. The seed contains no bookings. You can create sample bookings through the UI on upcoming weekdays so the demo remains relevant as dates change.

## AI assistant architecture

The chat submits each turn to a Next.js Server Action. The model can ask the server to search for rooms or select from the current search results. The server validates the search parameters, runs the database query, and sends the tool result back to the model. The app stores the current search and selection separately from model conversation history. The same server booking action handles room-page and chat confirmations.

| Path | Contents |
| --- | --- |
| `app/` | Routes and shared layout |
| `features/rooms/` | Catalog, filters, availability, and room details |
| `features/bookings/` | Reservation actions and booking history |
| `features/assistant/` | Chat UI, Responses API loop, and booking proposals |
| `features/auth/`, `lib/supabase/` | Sign-in, sessions, and Supabase clients |

## Verify and deploy

```sh
npm run lint
npm run build
```

The app can run on a Next.js host such as Vercel. Set the same environment variables for the deployment. Set up a separate demo Supabase project and configure server-side usage limits for the assistant before exposing a deployment with a paid API key.
