# Vela

Vela is a mobile dating app focused on genuine connections, verified real people, and a generous free core experience.

> Project status: the Expo + React Native + TypeScript app has been scaffolded, launched in Expo Go on a physical iPhone, and committed to GitHub. The first Vela visual foundation is being prepared on the `feat/vela-visual-foundation` branch; device validation is the next step.

## Product principles

- Core dating must remain free: discover profiles, send and receive ordinary likes, view incoming likes, match, and chat after a match.
- Never charge users to reveal who liked them or to unlock messaging after a match.
- Monetize optional convenience and visibility features, not access to human connection.
- Verification is a requirement for access, not a paid perk or a public status badge.
- Build privacy and safety into the product from the beginning.

## Initial technical direction

- Mobile: React Native, Expo, TypeScript, and Expo Router.
- MVP backend: Supabase (PostgreSQL, Auth, Storage, Realtime), subject to validation as implementation begins.
- Source control: GitHub.
- Start as a small, understandable MVP. Avoid premature microservices and paid infrastructure.

## Local development

From the repository root:

```powershell
cd mobile
npm install
npx expo start
```

For a network that blocks local device discovery, use an Expo tunnel:

```powershell
npx expo start --tunnel
```

Open the project with Expo Go on a device, or use the web command:

```powershell
npm run web
```

## Project documentation

- [Product scope](docs/PRODUCT_SCOPE.md)
- [Technical decisions](docs/TECHNICAL_DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)

## Working agreements

- Keep secrets, API keys, service-role keys, and local environment files out of Git.
- Prefer small changes that can be tested immediately.
- Explain commands before asking a beginner to run them.
- Record important product and architecture decisions in `docs/`.
- Do not add paid services unless we have a clear need and have discussed the cost.
