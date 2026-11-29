# Vela development roadmap

A staged plan. Each stage should produce something testable before moving on.

## Stage 0: Development environment
- [x] Install Node.js LTS.
- [x] Install Visual Studio Code.
- [x] Install Git.
- [x] Install Expo Go on a phone.
- [x] Verify Node, npm, and Git from PowerShell.

## Stage 1: First running app
- [x] Scaffold the Expo + TypeScript project locally.
- [x] Run it in Expo Go on a physical iPhone.
- [x] Connect the local folder to this GitHub repository.
- [x] Make the first app commit.

## Stage 2: Visual foundation
- [ ] Add Vela colors, typography, spacing, and reusable components.
- [x] Build the three-item bottom navigation (Chats, Swipes, Profile).
- [x] Implement the profile hub and dedicated Photos, About, Personal Information, Interests, Preview, and Settings views.
- [x] Build the discovery screen shell with local filter controls.
- [x] Build the Chats and new-matches empty states with list filters and search affordance.
- [ ] Validate the updated Vela screens on the physical iPhone.

Initial visual tokens, three-tab navigation, and screen shells have been prepared on the `feat/vela-visual-foundation` branch. A three-step profile onboarding UI is now being developed on `feat/profile-onboarding`. Keep these tasks open until the code is pulled locally and the screens are tested on-device.

## Stage 3: MVP functionality
- [ ] Authentication and onboarding.
- [ ] Profile creation and photo storage.
  - [x] Build a three-step profile form UI (basic details, about, interests and dating intentions).
  - [x] Add device photo selection (up to six), main-photo ordering, removal, and app-document storage.
  - [x] Persist profile drafts locally with AsyncStorage.
  - [ ] Upload profile photos to private Supabase Storage after account/auth setup.
  - [ ] Persist profiles in Supabase with RLS after account/auth setup.
- [ ] Discovery feed and filters.
- [ ] Likes and mutual matches.
- [ ] Chat list and messaging.

## Stage 4: Safety and production readiness
- [ ] Design reporting, blocking, and moderation workflows.
- [ ] Research and integrate a suitable verification provider.
- [ ] Review privacy, security, retention, and legal requirements.
- [ ] Add analytics, crash reporting, backups, and operational monitoring.

## Stage 5: Optional monetization
- [ ] Validate Vela Plus value and economics.
- [ ] Implement store-compliant purchases and receipt validation.
- [ ] Add Boost, Super Like, and Rewind without paywalling core dating.

## Rule

Do not mark a task complete until it has been implemented and tested. A mockup or written plan is not a working feature.
