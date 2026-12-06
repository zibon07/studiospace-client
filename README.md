# StudioSpace

A peer-to-peer marketplace where creators find, book and host photo studios, film stages, podcast lounges, music suites and art workshops.

**Live site:** (https://studiospace-client-pearl-nine.vercel.app/)
**Server repository:** (https://github.com/zibon07/studiospace-server.git)

## Features

- **Studio discovery:** browse every studio, search by name or location, filter by category and sort by newest, rating or price. Category cards on the home page open `/studios` with the filter already applied.
- **Rich studio pages:** image gallery carousel, specifications, amenities, host details and guest reviews.
- **Booking system:** pick a date and hours, see the live price, and send a request that is saved as Pending. Guests can track and cancel their pending bookings in My Bookings.
- **Double-booking prevention:** the server rejects any request that overlaps an already Confirmed booking, with a clear message naming the blocked time.
- **Host dashboard:** hosts see stats and earnings, then confirm, decline, complete or cancel booking requests for their studios.
- **Full studio management:** add, update and delete listings with image upload to imgbb, ownership checks and confirmation modals.
- **Secure authentication:** email and password with validation, Google sign-in, private routes that survive a page reload, and JWT stored in HTTPOnly cookies.
- **Polished experience:** light and dark theme toggle, branded loaders and skeletons, empty states, toast notifications on every action, a custom 404 page and a fully responsive layout.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Swiper |
| Authentication | Better Auth (MongoDB adapter), JWT in HTTPOnly cookies |
| Backend | Express.js, TypeScript, MongoDB |
| Image hosting | imgbb |
| Notifications | Sonner |
| Deployment | REPLACE (for example Vercel for the client and Render for the server) |

## Examiner Test Credentials

| Role | Email | Password |
|---|---|---|
| Host (owns studios and receives booking requests) | REPLACE_HOST_EMAIL | REPLACE_HOST_PASSWORD |
| Guest (books studios) | REPLACE_GUEST_EMAIL | REPLACE_GUEST_PASSWORD |

Suggested way to test: log in as the guest, book a studio owned by the host, then log in as the host and confirm the request from the Dashboard. Try booking an overlapping time slot to see the double-booking check.

## Run Locally

**Prerequisites:** Node.js 20 or newer, a MongoDB Atlas database, and the server repository running.

1. Clone and install the client.

   ```bash
   git clone REPLACE_WITH_CLIENT_REPO_URL
   cd studiospace-client
   npm install
   ```

2. Create `.env.local` in the project root.

   ```
   API_URL=http://localhost:5000
   NEXT_PUBLIC_IMGBB_KEY=your_imgbb_api_key
   ```

3. Set up the server (see the server README) and start it on port 5000.

4. Start the client.

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Environment Variables

| Variable | Purpose |
|---|---|
| `API_URL` | Address of the Express server. Next.js forwards `/api/*` requests to it. |
| `NEXT_PUBLIC_IMGBB_KEY` | imgbb API key used for studio image uploads. |

## How the Client Talks to the Server

Next.js rewrites every `/api/*` request to the Express server, so the browser only ever talks to one origin. That keeps the session cookie and the JWT cookie on the site's own domain and lets `proxy.ts` protect private routes before the page loads.

## Challenges Completed

- **JWT security:** protected server routes (create, update and delete studios, and all booking routes) read a JWT from an HTTPOnly cookie and answer 401 when it is missing or invalid, and 403 when a user touches a studio that is not theirs.
- **Double-booking prevention:** overlapping Confirmed bookings are rejected with a clear error message.
- **Theme customization:** light and dark mode switch the entire site.