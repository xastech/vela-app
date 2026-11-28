# Technical decisions

Status: initial direction, not an irreversible architecture.

## Mobile app

**Decision:** React Native + Expo + TypeScript.

Why:
- One codebase for iOS and Android.
- Fast feedback loop for a solo, AI-assisted build.
- Expo Go can make early device testing straightforward.

## MVP backend

**Provisional decision:** Supabase.

Expected services:
- PostgreSQL for application data.
- Supabase Auth for authentication.
- Supabase Storage for profile media.
- Realtime for chat updates where appropriate.
- Row Level Security (RLS) for access control.

Why start here:
- Fewer moving parts than operating a custom backend from day one.
- A useful free tier for early development and prototyping.
- PostgreSQL keeps the data model portable.

Before production, review current pricing, regional hosting, backup/restore, security limits, and whether the selected plan meets privacy and compliance needs.

## What we are not doing yet

- No NestJS service at the start unless a concrete requirement justifies it.
- No microservices.
- No production biometric pipeline until provider, legal basis, security, and data lifecycle have been assessed.
- No paid infrastructure without an explicit cost/benefit decision.

## Security baseline

- Never commit `.env`, API secrets, service-role keys, signing keys, or credentials.
- Client apps must never contain Supabase service-role credentials.
- Enable and test RLS for every user-owned table before exposing data.
- Validate permissions on the server/database, not only in the UI.
- Keep private media in protected storage and use access-controlled URLs.
- Treat user photos, messages, and biometric data as sensitive product data.

## Revisit these decisions when

- Real-time chat needs exceed the simple MVP approach.
- Discovery ranking or moderation needs dedicated services.
- Biometric verification is ready for a compliant provider integration.
- Scale, reliability, or operating costs justify a separate backend.
