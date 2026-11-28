# Vela

Vela is a mobile dating app focused on genuine connections, verified real people, and a generous free core experience.

> Project status: product concept and technical foundation. The mobile app has not been scaffolded yet.

## Product principles

- Core dating must remain free: discover profiles, send and receive ordinary likes, view incoming likes, match, and chat after a match.
- Never charge users to reveal who liked them or to unlock messaging after a match.
- Monetize optional convenience and visibility features, not access to human connection.
- Verification is a requirement for access, not a paid perk or a public status badge.
- Build privacy and safety into the product from the beginning.

## Initial technical direction

- Mobile: React Native, Expo, TypeScript.
- MVP backend: Supabase (PostgreSQL, Auth, Storage, Realtime), subject to validation as implementation begins.
- Source control: GitHub.
- Start as a small, understandable MVP. Avoid premature microservices and paid infrastructure.

## Getting started

The local Expo app will be scaffolded after the development environment is ready.

Planned first local setup:

```powershell
npx create-expo-app@latest vela-app
cd vela-app
npx expo start
```

See:
- [Product scope](docs/PRODUCT_SCOPE.md)
- [Technical decisions](docs/TECHNICAL_DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)

## Working agreements

- Keep secrets, API keys, service-role keys, and local environment files out of Git.
- Prefer small changes that can be tested immediately.
- Explain commands before asking a beginner to run them.
- Record important product and architecture decisions in `docs/`.
- Do not add paid services unless we have a clear need and have discussed the cost.
