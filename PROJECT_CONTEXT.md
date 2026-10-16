# EvFlow AI — Project Context

This document is the product and engineering handoff for contributors and AI agents working in this repository. Treat it as the source of truth for the intended product unless the user provides newer direction.

## Product

**EvFlow AI** is an AI-powered personal productivity platform. Its tagline is **“Plan smarter. Focus deeper. Achieve more.”** The purpose is to bring tasks, habits, notes, and an AI assistant into one unified productivity experience.

Target users include students and self-learners, software developers and freelancers, busy professionals, and people who want to track daily tasks, habits, and personal goals.

> Repository status: the current starter screens still implement an EV charging companion (stations, vehicle, trips/charging language). This conflicts with the productivity product described here. Replace that scaffold as product work proceeds; do not use EV charging content as the product specification. Existing assets may also carry EV branding and should be reviewed before reuse.

## Visual direction

Use a dark premium, mobile-first design. Avoid pure black for the main background. Cards need a subtle border and a slightly lighter surface; primary actions use a clear violet fill. Use bold headings and readable body text, 16–20 px card radii, 12–16 px button radii, and a consistent 8-point spacing scale. Motion should be subtle, including progress animation and modal presentation.

| Token | Color |
| --- | --- |
| Background | `#0B0B12` |
| Surface | `#151520` |
| Elevated | `#202033` |
| Primary | `#8B5CF6` |
| Accent | `#C4B5FD` |
| Success | `#34D399` |

Centralize these values (for example in `constants/colors.ts`) rather than scattering unrelated color literals through screens.

## Navigation and screen map

Use Expo Router. The five primary tab destinations are **Home, Tasks, AI, Habits, Profile**. Secondary screens open through stack routes.

| Route | Purpose |
| --- | --- |
| `app/(auth)/welcome.tsx` | Welcome and onboarding |
| `app/(auth)/sign-in.tsx` | Demo sign-in UI |
| `app/(auth)/sign-up.tsx` | Registration UI |
| `app/(tabs)/index.tsx` | Home dashboard |
| `app/(tabs)/tasks.tsx` | Task management |
| `app/(tabs)/assistant.tsx` | AI assistant |
| `app/(tabs)/habits.tsx` | Habit tracking |
| `app/(tabs)/profile.tsx` | Profile overview |
| `app/task/[id].tsx` | Task details and editing |
| `app/notes/index.tsx` | Notes list |
| `app/notes/[id].tsx` | Note editor |
| `app/insights.tsx` | Productivity analytics, stats, and history |
| `app/settings.tsx` | Theme and preferences |
| `app/paywall.tsx` | Premium plan preview |

The intended launch sequence is Splash → Onboarding → Sign In → Main App. Sign-in is currently specified as a demo UI; no real authentication or backend has been requested. The `index` route is the Home tab. Keep route files in the repository's actual `app/` directory; keep reusable components and business logic outside it. The supplied generic instructions mention `src/app/`, but this checkout currently uses root `app/` and `expo-router/entry`.

### Navigation behavior

- Moving among the five main tabs must preserve each tab's navigation/state; switching tabs should not unexpectedly reset the user to that tab's root.
- Task details, notes, insights, settings, and paywall are secondary stack destinations. Opening one should retain a usable back path to the previous screen, including the originating tab.
- The intended hierarchy is **Splash → Onboarding → Sign In → Main App tab navigator**. From the main app, users can open Task Details (edit, filter, create), Insights (stats, history), Notes (create, search), and Settings (theme, preferences); the paywall is a separate premium preview screen.
- Configure the Expo Router layouts to reflect this hierarchy: auth flow, persistent tab navigator, and secondary stack routes. Keep back behavior consistent with the platform.

## Reusable component library

Create shared, typed components instead of rebuilding repeated UI. Components should receive content and callbacks through props, not hardcode mock records.

| Component | Responsibility |
| --- | --- |
| `AppButton` | Primary, secondary, disabled, and loading variants |
| `AppInput` | Text entry, validation display, password visibility toggle |
| `ScreenContainer` | Safe area, background, and consistent screen padding |
| `AppHeader` | Title, back button, and optional actions |
| `GlassCard` | Premium surface card |
| `TaskCard` | Task information and completion interaction |
| `HabitCard` | Habit status and streak |
| `ProgressRing` | Daily progress visualization |
| `StatCard` | Analytics metric |
| `PriorityBadge` | Low, Medium, or High priority |
| `BottomSheet` | Create/edit forms |
| `EmptyState` | Empty list explanation and call to action |
| `LoadingState` | Skeleton or spinner |
| `ErrorState` | Error message and retry action |
| `ConfirmDialog` | Delete and sign-out confirmation |
| `TabBar` | Five primary destinations |

The shared library keeps repeated UI consistent and makes the architecture easier to maintain and review in a portfolio. Follow these component design rules:

- Type all props and callbacks with TypeScript.
- Pass display data and actions into components through props; never hardcode mock records inside reusable components.
- Provide variants on shared controls such as `AppButton` (primary, secondary, disabled, loading) instead of making one-off buttons for each screen.
- Include accessibility labels, disabled states, and adequate touch targets.
- Avoid unnecessary re-renders, but profile performance before introducing memoization or other optimization complexity.

## Suggested project organization

This is a logical guide, not a requirement to match every filename exactly:

```text
app/                         Expo Router routes and layouts
  (auth)/                    welcome, sign-in, sign-up
  (tabs)/                    home, tasks, assistant, habits, profile
  task/[id].tsx
  notes/                     list and editor
  insights.tsx
  settings.tsx
  paywall.tsx
components/
  ui/                        buttons, inputs, cards, dialogs
  dashboard/                 progress ring, stats, daily insight
  tasks/                     task card, form, filters
  habits/                    habit card, weekly strip
  assistant/                 chat bubble, composer, prompt chips
features/                    feature-specific logic as useful
store/                       Redux store and slices
services/                    service interfaces and mock implementations
data/                        local mock datasets
hooks/                       reusable state/data hooks
constants/                   colors, spacing, routes
types/                       task, habit, note, chat types
utils/                       date, validation, analytics helpers
assets/                      images, icons, fonts
global.css                   NativeWind styles
```

Root layout should own app-level providers, fonts, and navigation theme/configuration. Preserve Expo Continuous Native Generation: when `ios/` and `android/` are absent, configure native behavior through `app.json` and config plugins rather than creating native directories by hand.

## Local mock data

No backend is needed initially. Use realistic, typed local TypeScript objects and keep records out of reusable UI components. Include these datasets:

- `mockUser`: `id`, `name`, `email`, `avatar`, `plan`
- Tasks and habits: create typed records sufficient for the task and habit screens and their completion/streak interactions. Exact schemas have not yet been specified; keep them consistent across mock data, services, and store.
- `mockNotes`: `id`, `title`, `body`, `tags`, `pinned`, `updatedAt`
- `mockMessages`: `id`, `role`, `content`, `createdAt`
- `mockAnalytics`: `date`, `tasksCompleted`, `focusMinutes`, `habitsCompleted`
- `mockPlans`: `id`, `name`, `priceLabel`, `features`, `billingPeriod`
- `mockNotifications`: `id`, `title`, `body`, `read`, `createdAt`

Use current dates in production-like UI via `new Date()`. Format dates consistently and use a consistent timezone policy. Any dates shown in sample specs should be treated as examples, not fixed dates.

## State and service boundaries

Redux Toolkit is an option for shared domain state; do not put every small UI interaction in Redux.

- Shared Redux state: tasks, habits, notes, and demo session.
- Local component state: modal visibility, form input, selected filter, and password visibility.
- Derived selectors: completed task count, completion rate, and streak summary.
- Persistence: AsyncStorage may be added if demo state should survive restarts; it is optional.
- Services: screens/features should depend on typed service interfaces. Start with mock implementations; later an API implementation should be swappable without rewriting UI components.

## Interaction goals

The app should be interactive rather than a static portfolio mock. At minimum, implement the interactions implied by the specification: task completion and create/edit flows, habit status/streak actions, notes create/edit/search, assistant conversation UI, filters, empty/loading/error feedback, profile/settings navigation, and confirmation for destructive actions. Keep mock behavior explicit; do not imply that AI, authentication, billing, or remote sync is real when it is only a local demo.

The original acceptance-criteria checklist referenced in the user prompt was blank/omitted, so no more specific acceptance conditions are available yet.

## Build and run

This checkout uses npm (`package-lock.json` is present and `bun.lock` is absent), Expo SDK major version 57, Expo Router, TypeScript, and NativeWind. Use Node/npm commands here; install Expo-compatible dependencies with `npx expo install <package>` rather than a package-manager add command.

```bash
npm install
npx expo start
```

From the Expo CLI, open the app on a device/emulator or choose web. Package scripts also expose `npm run android`, `npm run ios`, and `npm run web` (these start Expo for the selected target).

Before changing Expo, EAS, or React Native APIs, read the Expo SDK 57 versioned docs at `https://docs.expo.dev/versions/v57.0.0/`. For details not covered there, start at `https://docs.expo.dev/llms.txt` and follow the relevant official documentation. Do not rely on remembered APIs across SDK versions.

Repository guidance asks contributors to run:

```bash
npx expo lint
npx tsc --noEmit
```

`npm run lint` is also defined as an alias for `expo lint`. Run lint and typecheck before considering an implementation task complete. Do not add or run tests unless specifically requested. If a dependency with native code is added, Expo Go may not contain it; use a development build as appropriate. Cloud EAS build/submit/update commands should follow the official EAS docs and use `npx eas-cli@latest <command>` for this npm project.

## Current repository snapshot

- `package.json`: Expo `~57.0.29`, React Native `0.86.3`, Expo Router `~57.0.27`, NativeWind 4.
- Route entry is configured as `expo-router/entry`.
- Existing routes are currently `app/index.tsx`, `app/splash.tsx`, and `app/_layout.tsx`.
- `app/index.tsx` is an EV charging discovery screen; `app/splash.tsx` has EV copy. These are scaffold content to replace for the productivity brief.
- `app.json` still uses the EV logo and `#070912` splash/adaptive-icon backgrounds. Revisit app name/branding, icon, and background as the productivity UI is implemented.
- No `ios/` or `android/` directories are currently part of the project structure, so follow the CNG rule above.

## Contributor workflow

1. Read this file and `AGENTS.md` before making changes.
2. Inspect existing routes/components before creating replacements; honor current repository layout (`app/`, not an assumed `src/app/`).
3. For Expo or React Native API changes, verify SDK 57 documentation first.
4. Build shared typed primitives and mock/service boundaries as features need them; keep screens mobile-first and cross-platform.
5. Run the requested repository checks (`npx expo lint` and `npx tsc --noEmit`) before reporting completion, and summarize changes and check results.
