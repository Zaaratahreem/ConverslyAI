# Signal Board: AI Review Triage Surface

#Hosted Link: https://converslyai.netlify.app/

Signal Board is a high-density review queue designed for product teams triaging AI-assisted workloads. The goal was to create a production-minded interface that remains readable under pressure, handles messy data gracefully, and prioritizes speed of movement over decorative branding.

## Product Intent

In a real-world triage scenario, the primary friction is context switching. Moving from a list to a detail view and back often causes the user to lose their place or forget the context of the previous item.

I designed this surface to minimize that cognitive load by implementing a non-interruptive detail flow, persisting the user's exact state across reloads, and providing immediate visual signals for priority and status.

## Engineering Decisions and Trade-offs

1. The Context-First Detail Flow (Drawer vs. Modal)

   I intentionally avoided a modal for the item details. In a high-volume queue, modals create a stop-and-go experience. By using a right-side slide-over drawer, the reviewer maintains a visual anchor to the queue. This allows for faster scanning and a more fluid transition between items, which is critical for a tool meant for triaging.

2. Centralized State Orchestration (useQueueData)

   Rather than scattering state across multiple components, I moved all the brain of the application into a custom useQueueData hook.

   Why? This separates the business logic, filtering, sorting, and persistence from the view layer, which is built with Tailwind components.

   Benefit: It makes the UI deterministic. Whether the user is on a mobile device or a 27-inch monitor, the data filtering logic remains consistent and easy to test.

3. Handling Real-World Data Messiness

   I did not use a happy-path dataset. The mock API is designed to stress-test the UI:
   - Text overflow: Implemented truncation and line-clamping for unusually long titles to prevent layout shifts.
   - Null states: Handled missing owners and empty tag arrays with fallback UI such as Unassigned to ensure the interface never looks broken or empty.
   - Perceived performance: Added a 400-700ms artificial delay to ensure the skeleton screens felt natural, preventing the flicker effect common in instant-load apps.

4. Accessibility and Power-User Features

   To move this beyond a tutorial project, I added:
   - Cmd/Ctrl+K shortcut: A common pattern in modern SaaS such as Slack or Linear to reduce the time it takes to start searching.
   - Density toggling: Recognizing that some users prefer scannability in Comfortable mode while others prefer information density in Compact mode.

## Future Iterations

If this were shipping to real users, my next three priorities would be:

- Optimistic updates: Implementing an optimistic UI pattern for the Mark Reviewed actions so the UI updates instantly while the API request happens in the background.
- Virtualization: If the queue grew from 50 items to 5,000, I would implement react-window or tanstack-virtual to maintain 60fps scrolling.
- Advanced filtering: Adding a Filter Preset system, for example My High Priority Items, that users could save and name.

## Getting Started

- Install: npm install
- Run: npm run dev
- Explore: Use Cmd+K to search and toggle between Comfortable and Compact modes to see the layout shift.
