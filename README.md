# Kalipano Hotel Website

Website for Kalipano Hotel by Sunbird, located in Dowa, Malawi.

## Technology

- Next.js App Router
- React
- TypeScript
- CSS

## Project structure

- \`src/app\`: route segments, layouts, metadata and global styles
- \`src/pages\`: page-level composition
- \`src/components/layout\`: site header, footer and brand
- \`src/components/home\`: homepage sections
- \`src/components/rooms\`: accommodation components
- \`src/components/reservations\`: reservation enquiry interface
- \`src/components/shared\`: reusable UI components
- \`src/data\`: hotel, room, experience and navigation content
- \`src/modules\`: feature business logic
- \`src/hooks\`: reusable React hooks
- \`src/lib\`: utilities and integrations
- \`src/shared\`: shared constants and types
- \`src/types\`: TypeScript types

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000.

## Reservations

The reservation enquiry form prepares an email addressed to Sunbird Central Reservations. Guests review and send the email from their email application. For immediate assistance, call 4424.

## Content maintenance

Update hotel details and imagery in \`src/data/hotel.ts\`, accommodation in \`src/data/rooms.ts\`, and experiences in \`src/data/experiences.ts\`.

Replace temporary image references with hotel-approved image assets before production.
