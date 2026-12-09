Influnite Frontend — Agent Guidelines
Purpose: Persistent context and working rules for AI coding agents contributing to Influnite's frontend.
Read this file before making changes. Treat the existing codebase as the source of truth when implementation details differ; inspect, report discrepancies, and do not silently rewrite architecture.

1. Product Context
Influnite is an influencer-marketing platform connecting brands/businesses and influencers/creators. Brands publish campaigns, creators discover and apply/propose to campaigns, and platform administration manages and oversees the platform.

Platform roles:
- Business / Brand — /brand
- Influencer / Creator — /influencer
- Admin — /admin
- Public / Shared — / and shared pages/components
Use the product terms consistently. “Business” and “Brand” refer to the same portal/role in current product context; use the naming already established by the relevant API, route, and UI rather than casually renaming it.

The frontend is being actively developed. Some directories/files are stubs, prototypes, empty, orphaned, duplicated, or not yet connected to routing. Do not assume a listed file is production-ready or active. Inspect before using it.
2. Non-Negotiable Role Color System
The side-specific color palette is already decided. Do not redesign, reinterpret, swap, or introduce a new accent palette. Every portal must use its assigned colors.
Portal	Background	Accent	Text
Business / Brand	#000000	#1B8565	#FFFFFF
Influencer / Creator	#000000	#6A0D7D	#FFFFFF
Admin	#000000	#076F92	#FFFFFF


Color enforcement
- Portal background base: black (#000000).
- Main text: white (#FFFFFF).
- Use only that portal's assigned accent for primary actions, active states, highlights, links, focus/selected states, key data emphasis, and role identity.
- Do not use Business green in Influencer UI, Influencer purple in Business UI, or Admin blue in either other portal.
- Do not use another saturated color as a competing accent.
- Neutral shades (e.g. white, black, and carefully chosen grayscale for borders, surfaces, secondary text, and disabled states) are allowed where needed for hierarchy and accessibility.
- On the public/shared landing page, use a neutral visual identity. If a role-specific accent is used in a role entry point or role-specific section, use that role's assigned accent. Do not blend the three portal accents into a rainbow gradient.
- Do not alter the palette for “better aesthetics.” If contrast needs improvement, adjust neutral surfaces, text, borders, opacity, or component treatment—not the approved accent.
Suggested CSS variables
Use or extend the project's existing token approach after inspecting it. Do not create competing token systems.
:root {
  --business-bg: #000000;
  --business-accent: #1B8565;
  --business-text: #FFFFFF;

  --influencer-bg: #000000;
  --influencer-accent: #6A0D7D;
  --influencer-text: #FFFFFF;

  --admin-bg: #000000;
  --admin-accent: #076F92;
  --admin-text: #FFFFFF;
}
If portal theme tokens or CSS variables are implemented, map them to the exact values above and consume them consistently. Avoid hardcoding role colors repeatedly across many components when a shared token is practical.
3. Frontend Technology Stack
Current project stack/context:
- React 19
- TypeScript 5.9, strict mode
- Vite 7
- Tailwind CSS v4 with @tailwindcss/vite
- React Router v7 using createBrowserRouter / RouterProvider
- Redux Toolkit + React Redux (global auth/session state)
- TanStack React Query (server state/cache; setup may still be incomplete)
- Axios through src/lib/axios.ts
- shadcn/ui (New York style, zinc base) and Radix UI primitives
- Lucide React icons
- Framer Motion for motion
- Aceternity/canvas effects where appropriate (existing examples include ShapeGrid, background-beams, and scroll progress)
- Google OAuth integration/provider currently present in bootstrap context
Do not add or replace libraries without a clear need. Inspect package.json, existing wrappers/providers, and current patterns before deciding to install, configure, or migrate dependencies.
4. Architecture: Feature-First, Role-Isolated
Organize domain code under src/features/<feature-or-role>/. Keep role-specific code isolated.

Expected feature areas:
src/features/
  admin/
  brand/
  influencer/
  shared/
Responsibilities
- api/ — API request functions only. No UI, page components, or React hooks.
- components/ — Feature-local UI pieces that are reusable within that feature.
- pages/ — Route-level page/view components; compose components and hooks.
- routes/ — Feature route declarations.
- hooks/ — Feature-specific React hooks, coordinating feature state/data as needed.
- types/ — Feature-specific types, payloads, and response/data shapes.
Shared/core areas
- src/app/store/ — Redux store and global reducers/slices.
- src/components/ui/ — Generic reusable UI primitives, shadcn/ui components, and domain-agnostic visual utilities.
- src/constants/ — Shared constants and route constants.
- src/lib/ — Infrastructure setup/utilities such as Axios, Query Client, and cn().
- src/providers/ — App-level providers (Redux, Query, theme, OAuth, etc.).
- src/routes/ — Root router and route protection/role guard infrastructure.
- src/types/ — Types shared across feature boundaries.
- src/theme/ — Theme tokens/utilities only if the existing implementation uses this area.
Do not create catch-all directories such as helpers, misc, or common to avoid making a placement decision. Use a specific feature or existing shared/core location.
Placement rules
- If UI or logic belongs to one portal, keep it inside that portal's feature folder.
- Put genuinely domain-agnostic components in shared UI.
- Do not move or rename files/folders merely to make the tree look “cleaner.”
- Before creating a new architectural layer or directory, check whether the project already has a suitable convention.
5. React & TypeScript Rules
- Use functional React components and hooks.
- TypeScript strictness is expected. Do not use any. Prefer explicit interfaces/types, unknown with narrowing, or generics.
- Give props, API payloads, API responses, state, and event handlers appropriate types.
- Avoid overengineering, premature abstraction, and giant components.
- Keep components focused. Extract components when they improve readability, reuse, or testability—not just to reduce line count.
- Avoid unnecessary effects. Do not use useEffect to derive values that can be computed during render; avoid effect-driven state loops.
- Use stable keys for lists.
- Avoid prop drilling when a local composition, feature hook, or established state solution is more appropriate.
- Do not suppress TypeScript/ESLint errors with @ts-ignore, broad disables, or unsafe casts as a shortcut. If a suppression is truly necessary, explain it and keep it narrow.
- Do not add dependencies without checking current installed packages and explaining why the dependency is needed.
6. State Management — Use the Right Tool
Do not place every state value in Redux.
Redux Toolkit
Use Redux for genuinely global/client state, especially:
- Authenticated user/session identity and role
- Global session-related state that must be available across routes
- Other cross-feature client state only when justified
Keep the store, slices, typed hooks, and reducer wiring in the established src/app/store/ structure.
TanStack React Query
Use React Query for backend/server state:
- Fetching and caching server data
- Pagination, filtering, sorting when backed by server data
- Mutations (create/update/delete/apply/etc.)
- Loading, error, stale, and refetch states
- Cache invalidation after mutations
Keep query keys consistent and feature-scoped. Prefer feature hooks that use the API layer and React Query rather than embedding server fetching into pages.
Local React state
Use useState / useReducer for component-local UI state such as:
- Open/closed dialogs, dropdowns, tabs
- Input state when not using a form library
- Temporary UI selections and interaction state
- Local stepper state
Form state
Use the project's established form solution. If no solution is established, inspect dependencies and discuss/confirm a proposal (React Hook Form + Zod is a reasonable candidate) rather than introducing it silently.
7. API & Backend Integration
API layer
- Never call fetch() or Axios directly from page or UI components.
- All HTTP requests must be made through exported functions in the relevant feature api/ file, using the configured Axios instance in src/lib/axios.ts.
- API files contain request/response communication only—not UI, toasts, navigation, or business workflows.
- Feature hooks/pages call API functions; keep responsibilities separated.
- Never hardcode backend URLs in components or feature API files. Use the configured Axios base URL/env strategy.
- Preserve withCredentials: true for cookie-based authentication.
- Do not invent endpoint names, request payloads, response fields, or backend behavior. Inspect server route/validator/controller/service code or existing API contracts before integrating.
- If backend behavior is unknown, report what must be verified instead of guessing.
Response contract
The backend's standard success envelope is:
export interface ApiResponse<T> {
  ok: boolean;
  message: string;
  data: T;
}
Standard error envelope:
export interface ApiErrorResponse {
  ok: false;
  message: string;
  data: null;
}
Handle the actual endpoint's data shape; do not assume all endpoint payloads are identical.
Error handling
- Preserve and show meaningful backend error messages (e.g. response.data.message) in the UI.
- Use the existing toast/alert/form-error pattern if one exists. Inspect first; do not create competing notification systems.
- Handle network errors, unexpected errors, and validation errors gracefully.
- Do not expose stack traces, internal server details, secrets, cookies, tokens, or raw debugging output to users.
- Avoid swallowing errors. A user-visible failure state and appropriate logging (without sensitive data) should be provided where needed.
8. Authentication, Session & Role Security
- The backend uses JWT access and refresh tokens with httpOnly cookies. Access token lifetime is currently 15 minutes and refresh token lifetime is currently 7 days (verify backend configuration if changing assumptions).
- The backend may also include tokens and the role's user object in its response. Never persist tokens in localStorage, sessionStorage, Redux, logs, or client-readable cookies. Treat httpOnly cookies as the session credential mechanism.
- Axios requests must use withCredentials: true.
- Never trust a role supplied by a form, URL parameter, local client state, or request body for authorization. Role access must be verified by backend middleware; frontend guards are UX/navigation protection, not a security boundary.
- Keep auth/session state limited to safe user/session information. Never store secrets or tokens in Redux.
- Implement auth bootstrap/session restoration according to the backend's actual session endpoint and existing architecture; do not assume a route or endpoint exists.
- Refresh-token behavior, interceptor retry logic, logout cookie clearing, concurrent refresh handling, and failure redirects must be verified against backend contract before implementation. Avoid multiple refresh loops or retrying a request indefinitely.
- Google OAuth must use the existing provider/configuration and backend contract. Never expose client secrets in frontend code or environment variables committed to the repository.
- Portal routes should not allow a user authenticated as one role to access another role's area. Use role guards as appropriate, and ensure the backend enforces authorization too.
9. Routing & Navigation
- Root router lives in src/routes/index.tsx (inspect its current implementation).
- Portal route definitions live in each feature's routes/ folder.
- Feature route arrays mounted under parent prefixes should use relative child paths (e.g. path: "login" rather than path: "/brand/login"), unless the root router intentionally defines standalone absolute routes.
- When adding a route, register/mount it in the root router. Do not leave new route files unmounted.
- Follow the existing React Router v7 router approach; do not mix router styles or add a second router.
- Authenticated pages should use the established ProtectedRoute; role-specific pages should use the established role guard, once those implementations are verified.
- Use centralized route constants if src/constants/routes.ts is established; avoid scattered hardcoded route strings.
- Include appropriate not-found handling and sensible post-login/post-logout navigation.
- Check for route duplication, orphaned route files, and prototype pages before building on them.
10. UI/UX Design Direction
The product should look intentional, modern, polished, and distinctive—not like a generic AI-generated admin template.
Design priorities
1. Clear visual hierarchy and legible typography.
2. Consistent spacing, alignment, sizing, and component behavior.
3. High-quality, restrained use of the portal's exact accent color.
4. Strong layouts with purposeful whitespace and balanced density.
5. Responsive design that is designed for mobile/tablet/desktop—not simply compressed.
6. Functional, accessible interaction states.
7. Product-specific visual identity and appropriate details; avoid template clichés.
Avoid
- Generic dashboard layouts that look copied from an AI SaaS template.
- Excessive gradients, glow effects, glassmorphism, blur, floating cards, rounded boxes, and decorative effects without a design reason.
- Using multiple competing accent colors.
- Excessive icon usage or emoji as UI decoration.
- Unnecessary animation or motion that harms usability/performance.
- Placeholder text, fake statistics, fake activity, fake charts, or invented customer logos presented as real.
- Repeating the same card layout for every section when a different composition would communicate better.
- Overdesign: the interface must remain usable and product-focused.
Design work process
For visual tasks:
1. Inspect the current screen, nearby pages, existing components, theme and CSS tokens, and user-provided screenshots/reference.
2. Identify the portal and apply its exact theme colors.
3. Understand what information/actions the page needs to present.
4. Implement the design using existing conventions and reusable components where appropriate.
5. Check the actual rendered result in browser if browser preview/tools are available. Do not claim visual verification if not performed.
6. Review desktop, tablet, and mobile layouts and fix obvious overflow, spacing, hierarchy, and interaction issues.
7. Keep existing functionality unless the user explicitly asks to change it.
When the user provides a screenshot/reference, use it as visual guidance. Do not reproduce a reference's unrelated branding, text, or color palette if it conflicts with Influnite's defined identity.
11. Tailwind, shadcn/ui & Styling
- Use Tailwind CSS v4 and the current project's setup.
- Use cn() from @/lib/utils for conditional class composition, where appropriate.
- Prefer existing shadcn/ui and Radix primitives when they fit; style them to the portal identity rather than accepting default styling blindly.
- Keep styles consistent with existing tokens. Avoid introducing a new CSS framework or another styling methodology.
- Avoid raw inline styles except for truly dynamic values that cannot reasonably be expressed with classes/CSS variables (e.g. canvas positioning or measured values).
- For repeated styles or theme-aware values, prefer tokens/CSS variables over repeating long arbitrary color values.
- Do not modify Tailwind/shadcn configuration or global CSS casually. Inspect current setup first.
- Ensure focus-visible, hover, active, disabled, selected, error, and loading states are designed—not forgotten.
- Ensure readable contrast, including secondary text on black/dark surfaces.
12. Accessibility & Responsive Behavior
- Use semantic HTML (buttons for actions, anchors/links for navigation, labels for inputs).
- Inputs must have labels or accessible names. Avoid placeholder-only labels.
- Keyboard navigation and focus visibility must work.
- Dialogs, menus, tabs, accordions, and other interactive patterns should use accessible primitives where possible.
- Do not convey status/error/success only by color.
- Respect reduced-motion preferences where practical, especially for nonessential animations.
- Test common viewport widths and prevent horizontal overflow.
- Touch targets should be comfortable on mobile.
- Use appropriate alt text for meaningful images; decorative imagery should be treated as decorative.
13. Forms & Validation
- Use controlled forms or the established form library. Do not introduce uncontrolled inputs as the project's default pattern.
- Every form should use a semantic <form> and submit handler, with submit behavior correctly preventing browser-default navigation when needed.
- Validate on the client for user experience, but backend validation remains authoritative.
- Validation rules should match backend validators. Do not invent stricter or incompatible rules.
- Display field-level errors where useful and form-level/API errors clearly.
- During submission: prevent duplicate submits, show loading feedback, and disable relevant controls.
- Preserve entered values after recoverable errors.
- Passwords and sensitive inputs must not be logged or stored beyond the form/session needs.
- Use correct autocomplete attributes and input types where applicable.
- Verify success behavior: feedback, navigation, session state, and cache updates.
14. Async UI States
Any data-driven view should thoughtfully handle:
- Initial loading (prefer meaningful skeletons or loading states; avoid layout shifts)
- Empty state (explain what it means and provide a relevant next action if possible)
- Error state (clear message and retry where appropriate)
- Success/updated state
- Pagination/loading more, if applicable
- Mutations in progress and duplicate actions
- Optimistic updates only when appropriate and reversible
Do not render a blank screen or leave a button apparently inert while a request is in progress.
15. Naming & Code Conventions
Follow existing project conventions and do not rename patterns without reason.
- React components/pages: PascalCase.tsx (e.g. InfluencerRegisterPage.tsx).
- API modules: kebab-case (e.g. influencer-auth.api.ts, campaign.api.ts).
- Hooks: follow existing hook naming; commonly useSomething.ts / use-something.ts. Inspect and remain consistent.
- Route files: follow the feature's existing pattern (adminRoutes.tsx, brand.routes.tsx, etc.); avoid introducing new inconsistency.
- Types: descriptive PascalCase type/interface names; feature type files follow established naming.
- Variables/functions: camelCase.
- Constants: follow established convention; uppercase snake case for true constants where appropriate.
- Avoid unclear abbreviations and excessively generic names.
- No any; do not use @ts-ignore to bypass typing.
16. Component Boundaries & Reuse
- Reuse existing components when they genuinely fit.
- Shared components must be role/domain-agnostic; portal-specific visual or business behavior belongs in its portal.
- Do not create a shared component just because two snippets look similar if their behavior or design semantics differ.
- Avoid premature design systems or abstraction layers.
- Avoid copy-pasting large components across portals. If there is meaningful commonality, consider a shared component with explicit props and role theme variants—but ensure it does not mix portal accent colors internally in ways that violate theme rules.
- Keep page components focused on layout and composition. Put complex reusable interactions in components/hooks.
- Keep business workflows in feature hooks/services on the client only as appropriate; backend remains authoritative for business rules.
17. Animation & Visual Effects
- Use Framer Motion only where it improves feedback, continuity, or visual storytelling.
- Animations should be restrained, purposeful, and performant.
- Avoid animating large amounts of content unnecessarily or adding effects simply because a library is available.
- Use existing canvas/Aceternity effects selectively. Do not add multiple background effects to every page.
- Ensure effects do not interfere with reading, scrolling, clicks, keyboard use, or mobile performance.
- Respect reduced-motion preferences where possible.
18. Security & Privacy
- Never expose secrets, client secrets, private API keys, tokens, cookies, or sensitive server details in frontend code, source control, logs, or UI.
- Vite environment variables prefixed with VITE_ are public in the built client. Only put values intended to be public there (e.g., OAuth client ID, not a client secret).
- Do not log request bodies containing passwords, tokens, personal information, or sensitive data.
- Avoid unsafe HTML rendering. Do not use dangerouslySetInnerHTML unless necessary, trusted, sanitized, and reviewed.
- Do not make client-side role checks the only authorization control.
- Do not expose internal stack traces or raw server errors.
19. Existing Project State (Starting Snapshot)
This is a snapshot supplied by the project owner; it may become outdated. Verify before acting.
- src/App.tsx mounts RouterProvider.
- src/main.tsx is the bootstrap point (Google OAuth provider and dark-mode setup are reported here).
- src/app/store/ is a Redux store placeholder.
- src/lib/axios.ts uses a localhost API base URL and withCredentials: true.
- src/lib/query-client.ts is a placeholder.
- src/providers/query-provider.tsx, redux-provider.tsx, and theme-provider.tsx are empty placeholders.
- Root router is src/routes/index.tsx; reported to be missing brand routes registration.
- Admin has mock listing pages and a login prototype (alert-based).
- Brand pages are mostly stubs; Login.tsx and Register.tsx prototypes are reported orphaned; brand routes reported unmounted.
- Influencer login is styled but reported to use uncontrolled inputs; register is styled but reported not to submit.
- Shared landing page at src/features/shared/pages/LandingPage.tsx is reported active at /.
- LandingPagee.tsx is a duplicate/typo-named dev navigation hub reported active at /home.
- Shared marketing components include Hero, Navbar, ChaosSection, DashboardSection, WorkflowSection, TrustSection, FAQSection, FinalCTA, Footer, plus reported orphaned alternatives.
- src/constants/routes.ts is empty in this snapshot.
- Theme files and shared API/hooks/types directories may be empty.
- Existing components include background-beams.tsx, scroll-progress.tsx, and ShapeGrid.tsx.
- There may be dead files, prototypes, and duplicate implementations. Audit and verify before deleting or consolidating.
20. Agent Workflow — Required Before & After Changes
Before implementing
1. Read this file and any applicable root-level agent instructions.
2. Inspect relevant files and the current git status. Do not overwrite or discard user changes.
3. Understand the current implementation and dependencies; search for existing components, hooks, API functions, route patterns, and tokens before creating new ones.
4. For API tasks, inspect the matching backend route/validator/controller/service/repository or trusted API documentation to confirm contract.
5. Clarify only if a decision is genuinely blocking. Otherwise state reasonable assumptions and proceed conservatively.
6. For broad/complex tasks, briefly state the plan and files/areas likely to change before editing.
While implementing
1. Make focused changes related to the task.
2. Preserve existing behavior unless the task explicitly requires changing it.
3. Follow role theme and architecture.
4. Avoid unrelated refactors, mass renames, dependency changes, or formatting churn.
5. Do not fabricate backend functionality or fake data as if it were real. Mock/demo data must be clearly identified and appropriate for a mock UI task.
6. If you discover a relevant architectural defect, explain it; do not silently expand scope.
After implementing
1. Review the diff and ensure no unrelated files were changed.
2. Run the available relevant checks (lint, TypeScript/build, tests) when possible; inspect package scripts first.
3. Fix issues caused by your changes.
4. Report what changed, files touched, checks run and their outcomes, and any remaining gaps.
5. If browser preview is available and the task is visual, inspect the rendered UI and state what you verified.
6. Do not claim a test, build, browser inspection, or visual check was run if it was not.
21. Never Do These
- Never change the approved portal colors.
- Never mix the three role accents in one portal.
- Never call fetch()/Axios directly in UI components.
- Never use any.
- Never invent API contracts or assume backend endpoints.
- Never put secrets/tokens in frontend storage or logs.
- Never treat client role guards as security.
- Never create competing state-management, notification, styling, routing, or theme systems.
- Never add a dependency or perform a large refactor without a reason.
- Never remove user work, prototypes, or files without confirming their usage and asking when removal is consequential.
- Never claim implementation or verification that did not happen.
22. How to Interpret User Requests
The user's task instructions take precedence over general preferences in this file, but do not override security, the approved role color palette, or backend contract.

When the user asks for UI work, prioritize the requested visual outcome while respecting the assigned portal palette and existing architecture. If the user asks for a change that conflicts with an established rule, point out the conflict and ask for clarification rather than silently changing the rule.

When working in this codebase, the objective is not just to produce code that compiles. Produce a maintainable, cohesive, responsive, accessible frontend that feels like Influnite, respects its role separation, integrates correctly with the backend, and is understandable to the project owner.