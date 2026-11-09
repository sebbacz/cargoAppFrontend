# Air Freight Operations

## Challenges & Accomplishments

### What was hard

Time zones were the hardest part. The data comes in as UTC but planners want Brussels time, and my first version was
an hour off (two after summer time). Now all converting goes through `utils/brusselsTime.ts`.

The data also changes while you look at it, because other planners work at the same time. I poll every 10 seconds with
TanStack Query, and after a bug with hand-typed query keys I made a key factory (`lib/queryKeys.ts`).

Declaring the load final is not one button: check first, show the results, confirm soft warnings in a dialog, and show
the report if it's refused.

Keycloak took a while to get working. All role checks now go through one `useRoles` hook.

Halfway through, my pages did way too much, so I refactored: pages only read the URL, every mutation has its own hook,
and ESLint blocks imports in the wrong direction.

### What I'm proud of

I'm most proud of the floor plan. It's an SVG drawing of the aircraft deck where you select a ULD and then click a
position to place it. It took a few tries before it looked like an actual plane, but it makes the load planner a lot
clearer than a plain table would.

I'm also happy with the forms. React Hook Form with Zod schemas means the delay form checks things like the IATA delay
code format right away, and the same schemas check the data that comes in, so a wrong field gives a clear error
instead of breaking somewhere deep in a component.

Smaller things I like: the flight search is stored in the URL, so after a reload you still see the same flights, and
when something fails to load you get a Retry button instead of a blank page.

---

## ✅ Finished Features

- [x] Login through Keycloak (OIDC + PKCE); every route behind a route guard
- [x] Role-based actions: `flight_planner` for delays and actual times, `load_planner` for the load; everyone can read
- [x] Flight list with search and state filter, kept in the URL, refreshed every 10 seconds
- [x] Flight summary on the home page
- [x] Flight detail: scheduled, estimated and actual times in Brussels local time, flight state badge
- [x] Register, edit and remove departure/arrival delays (IATA delay code validated with Zod)
- [x] Record actual departure and arrival times (departure only possible once the load is final)
- [x] Load planner: list of booked ULDs, aircraft floor plan, place a ULD on a deck position
- [x] Check the load (balance, all cargo loaded, offloading order) and show the results
- [x] Declare the load final, with confirmation of soft warnings and the refused report on hard failures
- [x] Error handling: form validation errors, failed queries with Retry, error boundaries on detail pages
- [x] Not-found page for unknown URLs

---

## ❌ Unfinished / Planned Features

- [ ] Unit tests for the pure functions in `utils/` (`pnpm test` is set up, the `tests/` folder is not there yet)
- [ ] Drag and drop of ULDs onto the floor plan (now: select, then click)
- [ ] Removing a ULD from a position again
