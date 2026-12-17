# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite, multi-page with React Router (same stack as the sibling First Nutrition project). Deploy target: Vercel (not yet confirmed).

## Users

People in Lebanon looking for a gift or a statement piece: someone preparing a baptism or communion, a celebration that needs a chocolate arrangement, or a home or office that needs art. They usually arrive from Instagram (@highcreativity.lb) on a phone, browse what the store carries, and decide whether to ask about a piece or visit the store in Dbayeh.

## Product Purpose

A showcase of everything High Creativity carries, grouped into collections. Success is a visitor finding a piece they want and ordering it on WhatsApp, or coming to the store. There is no online checkout. Prices are shown as the owner gives them (src/data/prices.js), and the order itself goes through WhatsApp.

## Positioning

One store in Dbayeh that combines art, art objects, chocolate in its own branded boxes, and faith keepsakes under one house identity ("Where creativity takes shape"). The brand's own pillars, as posted: art objects, chocolate, architectural design.

## Operating Context

- Discovery happens on Instagram; the site is linked from the bio.
- Orders go to WhatsApp with the piece name prefilled. WhatsApp is for prices and orders only (owner, 2026-12-17): the message says hello and orders the piece at its price, or asks the price where none is set. The map, address, hours and phone are shown on the site itself, never behind a button.
- The physical store is in Dbayeh, Lebanon (Google Maps: https://maps.app.goo.gl/8tYuDYZ6o9yfMVDm6).
- The studio also takes on architectural and interior design projects.

## Capabilities and Constraints

- Pages: home (intro, then collections immediately after), one page per collection, one page per piece, visit/contact.
- Collections: Paintings, Wall sculpture, Art objects, Chocolate, Faith & keepsakes.
- Every piece has a WhatsApp action: "Order on WhatsApp" beside its price, or "Ask the price or order" while it has none.
- English only.
- Confirmed 2026-12-17: phone and WhatsApp +961 79 100 094 (owner, replacing +961 3 686 473). Address Zouq El Kharab, Dbayeh, open Monday to Saturday 10:00 to 19:00, closed Sunday (the store's Google Maps listing). The wall faces are painted metal, a set of six (Instagram, 16 December).
- Open decisions (TODO owner): the price of every piece (none are posted on Instagram; type them into src/data/prices.js), piece sizes (none are posted either), and the real names and materials of the other pieces. Do not invent them.
- A home intro film will be produced in Higgsfield later; the home intro must accept a video when it exists.
- Image generation: Higgsfield, Nano Banana 3 in 4K (2 credits an image), always from the store's real photos. Tell the owner the cost before spending. The calligraphy relief is only ever enlarged, never regenerated.

## Brand Commitments

- Name: High Creativity. Monogram: "HC" in a high-contrast Didone serif, H in orange, C in white/cream, on a warm charcoal card. Wordmark: HIGH CREATIVITY in widely spaced serif capitals, traced in src/components/Wordmark.jsx.
- House colours as used on their packaging and posts: burnt orange, charcoal, slate blue-grey (gift box lid with an orange edge stripe), cream. They post explicitly about why orange is their colour.
- Packaging: slate rigid boxes with an orange edge and the HC monogram; long orange sleeve boxes.
- Voice from their captions: warm, short, confident ("Where creativity takes shape.", "A symbol of faith, a memory to keep.", "Ordinary was never the idea.").

## Evidence on Hand

- Site photos in assets/wall and assets/pieces, re-photographed with Higgsfield on 2026-12-17 from the Instagram originals; full-size masters in assets/masters (not in git). Instagram post images and reel frames in assets/img (paintings, wall faces, calligraphy relief, vase, sculpture, tic-tac-toe set, chocolate domes, gift boxes, baptism plaques, figurines, candles, store interior). Originals in assets/ig.
- Piece names: only the store's own. Every post, caption, on-screen title and reel was read on 2026-12-17; they name the painted metal faces, the chocolate gift box, the tic-tac-toe game, the baptism souvenirs and (as slogans) the six Christmas arrangements. The other ten pieces have no published name, so the site shows none (owner, 2026-12-17). Never invent one.
- No testimonials, prices, press or customer counts exist. Do not fabricate any.
- Christmas: six chocolate arrangements from the store's posts of 14 December 2026, named with the words on those posts, re-photographed with Higgsfield from the originals (assets/ig/x-dec14-*). They leave the site by themselves after 6 January 2027 (CHRISTMAS_ENDS in src/data/collections.js).
- Custom family line-art portraits appear in a reel but show real customers' likenesses; do not use those frames.

## Product Principles

1. The pieces lead; the interface frames them like a gallery, never a marketplace.
2. Every collection is one tap from the home intro.
3. Asking about a piece is always one tap away, with the piece already named.
4. Only real store facts; anything unknown stays a visible placeholder for the owner.
