# Kalipano Hotel — Website Concept

A mobile-first website concept for Kalipano Hotel by Sunbird, built from the supplied eight-screen visual reference.

## Product direction

This repository is for a responsive website, not a downloadable native mobile app. The mobile reference is translated into a website experience that works on phones, tablets and desktop browsers.

The first release focuses on:
- A premium countryside-resort landing page.
- Accommodation discovery for Deluxe Rooms and Suites.
- Experiences around Kalipano Dam and the resort.
- Dining and meetings information.
- A reservation-request form with a clear prototype-only confirmation state.

## Stack

- Next.js 16.5.3 (App Router)
- React 19.3.1
- TypeScript
- Custom CSS (no UI framework)

## Content notes

The initial property copy is based on Sunbird's published resort profile, which describes Kalipano as a 54-room country resort in Dowa, approximately 86 km from Lilongwe, with three meeting rooms, a bar, indoor restaurant, fishing at Kalipano Dam, agri-excursions, an outdoor swimming pool, water sports and two event gardens.

This is a concept, not an official hotel website. Room categories shown in the supplied design are retained as draft presentation content. Rates, room inventories, full room amenities, opening hours, operational details and direct booking contacts must be confirmed by the hotel before production.

## Reservation form status

The form is interactive for demonstration only. It does not send, store or transmit reservation requests. A real booking workflow must be connected to an endpoint or the hotel's approved reservation system, with hotel-approved recipient details and privacy wording.

## Image notes

Initial image references are temporary public third-party image URLs used to make the concept tangible. They are not represented as hotel-owned or cleared assets. Replace them with approved Kalipano/Sunbird photographs and obtain the necessary usage rights before public launch.

Temporary visual references:
- Resort aerial image: [Austin Madinga — Malawi Tourism Master Plan and Secondary Cities](https://www.austinmadinga.com/malawi-tourism-master-plan-secondary-cities/)
- Room image: [Trip.com — Kalipano Country Hotel](https://us.trip.com/hotels/dowa-1-hotel-detail-108744878/kalipano-country-hotel/)
- Dining image: [BrownPages Africa — Kalipano Hotel](https://brownpages.africa/listing/kalipano-hotel-by-sunbird/)
- Waterside image: [Malawi Broadcasting Corporation — Official opening](https://mbc.mw/all-set-for-official-opening-of-kalipano-hotel-by-sunbird/)

These links identify the public pages from which the temporary image references were found; they do not establish reuse rights.

## Reference material

- [Sunbird press release: management of Kalipano Resort in Dowa (5 April 2023)](https://www.sunbirdmalawi.com/press-room/posts/sunbird-tourism-plc-to-manage-kalipano-resort-in-dowa.html)
- [Malawi Government: President Chakwera opens Kalipano Hotel (28 August 2023)](https://www.malawi.gov.mw/index.php/component/content/article/79-blog/214-president-chakwera-opens-kalipano-hotel)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Next implementation steps

1. Replace temporary photography with approved property images.
2. Confirm room categories, room amenities, rates and booking policies.
3. Connect reservation requests to the hotel's approved workflow.
4. Add analytics, SEO metadata, accessibility checks and production deployment settings.
