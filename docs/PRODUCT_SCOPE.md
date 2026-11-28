# Vela product scope

This document records the current product decisions. Open questions remain explicitly marked rather than silently assumed.

## What Vela is

A classic dating app built around profile discovery, likes, mutual matches, and conversations. Vela is not a roommate-finding or shared-rent app.

## Core experience

1. Registration and account creation.
2. Required phone confirmation and identity/liveness verification before entering discovery.
3. Profile creation with a required main photo and personal details.
4. Discovery feed with full-screen photos, likes, passes, and filters.
5. Mutual likes create a match.
6. Users can start and continue a conversation after matching.
7. Profile editing, account controls, safety tools, and notification settings.

## Free core

The following remain available without a subscription:
- Creating and maintaining a profile.
- Browsing profiles and using ordinary likes.
- Seeing incoming likes.
- Matching.
- Messaging after a mutual match.
- Essential profile and safety features.
- Core discovery filters.

Do not introduce a paywall for seeing who liked a user or for messaging after a match.

## Optional monetization

Potential paid conveniences:
- Vela Plus.
- Boost.
- Super Like.
- Rewind.

Current working Plus allowance (not final pricing or a permanent commitment):
- 1 user-scheduled Boost per day, not accumulated if unused.
- 5 Super Likes per day.
- 5 Rewinds per day.

Boost improves profile visibility but does not guarantee likes or matches. Free users may also buy Boost separately. All quantities and prices require later validation.

## Profile and discovery

Profile information may include:
- Name, age, city.
- Height and body type.
- Worldview.
- About me and interests.
- Photos showing the actual user.

Search preferences belong in discovery filters, not in the public profile or general account settings. Optional filters should not exclude profiles unless the user enables them.

Dating intentions:
- Serious relationship.
- New connections.
- Casual dating.

A user may choose one primary intention and optionally one additional intention. These guide discovery but should not become rigid barriers.

## Navigation

Three bottom navigation destinations:
- Chats.
- Swipes (central, primary destination).
- Profile (includes settings).

No separate notifications tab and no extra central action button.

## Chats

- A horizontal row for new matches where neither person has started a conversation.
- Active conversations below.
- Once a first message is sent, the match moves into the regular conversation list.
- A new match remains visible until conversation begins.

## Vela Trust and privacy

The intended policy is that only verified real people can enter discovery. The planned checks include phone confirmation, liveness and presentation-attack resistance, protection against injected or manipulated video streams, and face comparison with profile photos.

Important constraints:
- Do not require passport or identity-document collection as the default approach.
- Minimize biometric collection and retention.
- Keep biometric material out of the ordinary application database where possible.
- Use encryption, strict access controls, deletion rules, and a human appeal path.
- Do not promise perfect detection or absolute protection.
- Do not expose internal fraud scores to users.

The legal basis, consent flow, data retention, provider selection, and jurisdiction-specific compliance must be researched before implementing real biometric verification.

## Visual direction

- Modern Glass × Cinematic.
- Full-bleed photography, not framed photo cards.
- Lavender/purple base palette with peach accents and soft glass surfaces.
- Manrope for headings and buttons; Inter for body text.
- Keep the UI warm, restrained, and distinct from competing dating apps.

## Explicit non-goals for the first MVP

- Roommate search or shared apartment functionality.
- Premature microservices.
- Paid access to basic dating interactions.
- Public verification badges when verification is mandatory for everyone.
