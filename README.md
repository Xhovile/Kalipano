# Kalipano Hotel Website

Website for Kalipano Hotel by Sunbird, located in Dowa, Malawi.

## Technology

- Next.js App Router
- React
- TypeScript
- CSS

## Project structure

- src/app: route segments, layouts, metadata and global styles
- src/views: page-level composition rendered by App Router routes
- src/components/layout: site header, footer and brand
- src/components/home: homepage sections
- src/components/rooms: accommodation components
- src/components/reservations: reservation enquiry interface
- src/components/shared: reusable UI components
- src/data: hotel, room, experience and navigation content
- src/modules: feature business logic
- src/hooks: reusable React hooks
- src/lib: utilities and integrations
- src/shared: shared constants and types
- src/types: TypeScript types

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Reservations

Reservation enquiries are submitted securely to the hotel's reservation system. Guests receive a reference number, and the reservations team reviews each request before confirming availability.

## Content maintenance

Update hotel details and imagery in `src/data/hotel.ts`, accommodation in `src/data/rooms.ts`, and experiences in `src/data/experiences.ts`.

Accommodation categories and room inventory are maintained in `src/data/rooms.ts`. Property details and image references are maintained in `src/data/hotel.ts`.

## Accommodation source notes

The published Kalipano Hotel profile lists 47 Deluxe Rooms, 6 Suites and one special-needs room, for a total of 54 rooms:
https://www.autoyas.com/MW/Unknown/115155081572525/Kalipano-Hotel

Guest-room photographs are currently referenced from the Kalipano Country Hotel photo listings on Trip.com and tiket.com. Confirm usage permissions and replace with hotel-owned photography where available:
https://us.trip.com/hotels/dowa-1-hotel-detail-108744878/kalipano-country-hotel/
https://www.tiket.com/en-us/hotel/malawi/kalipano-country-hotel-605001685153028143


## Reservation management setup

The reservation workflow stores requests and confirmed room allocations in PostgreSQL.

1. Provision a PostgreSQL database and set DATABASE_URL.
2. Set DATABASE_SSL=true for a managed database that requires SSL. For a CA-verified connection, set DATABASE_SSL_CA to the provider CA certificate.
3. Copy .env.example to .env.local and configure the server-side secrets.
4. Install dependencies and run the schema migration from the project root (the command reads DATABASE_URL from .env.local):

    npm install
    npm run db:migrate:reservations
    npm run dev

The hotel administrator opens /admin/reservations. Set a strong RESERVATIONS_ADMIN_PASSWORD and an independent ADMIN_SESSION_SECRET of at least 32 characters. Keep both server-side; never expose them through NEXT_PUBLIC variables.

For email delivery, configure the SMTP variables. SMTP_FROM must be an address authorised by the email provider. Reservation records are still stored when SMTP is not configured, and the admin screen displays the notification state.

A guest submission is a pending request, not a confirmed booking. The hotel team must review it, assign a room category and confirm it. The confirmation operation checks room inventory across every night of the requested stay under a PostgreSQL transaction lock.
