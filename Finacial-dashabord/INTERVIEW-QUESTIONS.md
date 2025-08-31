# Finance Dashboard — Comprehensive Interview Question Bank

Note: These are prompts an interviewer might ask. Use them to guide your talking points. Tailor to your actual build.

## 1) Product and UX
- What problem does this dashboard solve? Who is the target user?
- How did you choose the initial KPIs and why do they matter (e.g., MRR, ARR, expenses, cash flow)?
- How did you balance simplicity and depth (overview vs. drill-down)?
- What are the primary user journeys on the homepage and the transactions page?
- How did you ensure the UI is understandable at a glance?
- How would you validate this dashboard with real users and iterate?

## 2) Architecture and Tech Choices
- Why did you choose Next.js App Router for this project?
- What tradeoffs did you consider vs. a CRA/Vite SPA or a server-rendered framework?
- Why keep this version frontend-only with mock data? How would you add a real backend?
- How did you structure components to be reusable and maintainable?
- What third-party libraries did you choose (e.g., Tailwind, Recharts) and why?
- How would you organize the project as it grows (modules, feature folders, domain boundaries)?

## 3) Next.js App Router Concepts
- How do layouts, pages, and route segments work in the App Router?
- When do you use Server Components vs Client Components?
- What belongs in app/layout.tsx vs app/page.tsx vs a client component?
- How would you add metadata (title, description) or Open Graph tags?
- How would you implement protected routes or role-based access if needed?
- How would you choose between static rendering, SSR, and ISR for different pages?

## 4) Data and State Management
- Where does mock data live in this project, and why (e.g., public/data/*.json)?
- How would you replace mock files with a real API or database?
- How would you type your data (TypeScript interfaces) and handle schema changes?
- What is your strategy for loading, error, and empty states?
- When would you use SWR or React Query in this app? When would you fetch in a Server Component instead?

## 5) UI/Styling and Design System
- Why Tailwind CSS? What benefits did it bring to velocity and consistency?
- What is your color system (3–5 colors) and how did you ensure contrast/WCAG?
- How did you approach responsive design and layout spacing?
- How did you avoid layout shifts and maintain visual hierarchy?
- How do you enforce consistent typography with as few fonts as possible?
- How would you add dark mode correctly and safely?

## 6) KPIs and Cards
- How did you design KPI tiles for quick scannability?
- How do you handle large numbers (formatting, currency, localization)?
- How do cards adapt on mobile vs. desktop (grid, stack, overflow)?
- How would you make KPI tiles dynamic if data changes frequently?

## 7) Charts (Recharts)
- Why Recharts instead of alternatives (Chart.js, ECharts, Visx)?
- How do you handle responsive charts and tooltips accessibly?
- What’s your approach to choosing the right chart (line vs bar vs area)?
- How do you handle empty data, sparse data, or outliers?
- How would you theme a chart (colors, stroke widths) for better readability?
- How would you optimize chart performance for larger datasets?

## 8) Transactions Table, Search, and Filters
- How did you design the table for readability and scan patterns?
- How does the search/filter work? Client-side vs server-side?
- How would you implement sorting, pagination, or infinite scroll?
- How would you export to CSV/Excel? What about importing transactions?
- How do you handle very large tables (virtualization options like react-virtual/AG Grid)?
- How would you debounce filters/search for performance?

## 9) Accessibility (A11y)
- What steps did you take to ensure proper color contrast?
- How did you handle keyboard navigation and focus states?
- How do screen readers interpret the navbar, main content, and interactive controls?
- How do you label icons and hide decorative elements from assistive tech?
- How would you test accessibility (axe, Lighthouse, screen reader passes)?

## 10) Performance and Web Vitals
- What are the main performance considerations for this app (bundle size, hydration, charts)?
- How do Client vs Server Components affect performance and memory?
- How do you avoid unnecessary re-renders (memoization, stable props)?
- How would you measure performance (Lighthouse, Core Web Vitals, profiling)?
- How would you handle image optimization and font loading?
- How would you split code for charts and heavy UI to reduce initial payload?

## 11) Navigation and Layout
- Why a top navbar vs side navigation for this information architecture?
- How did you implement active link states and route-aware styling?
- How do you ensure the navbar is accessible (landmarks, roles, keyboard support)?
- How do you avoid nested mains and use semantic landmarks correctly?
- How would you add breadcrumbs or sub-navigation for deeper drill-downs?

## 12) Error Handling and Edge Cases
- How does the app behave when data fails to load?
- How do you display partial data (KPIs load but chart fails)?
- How do you handle no results or zero states in the table?
- How do you guard against malformed data or schema changes?
- How would you add logging/monitoring (Sentry, Vercel monitoring) in production?

## 13) Security and Privacy
- What are the security considerations in a frontend-only demo?
- If you added auth, what would you use (e.g., Supabase Auth, Auth.js)? Why?
- How would you protect API routes and data at rest/in transit?
- How do you prevent XSS in user-facing fields like search?
- How would you approach permissioning for sensitive finance data?

## 14) Internationalization and Localization
- How would you add i18n (routing, translations, currency/number formats)?
- What are i18n considerations for dates, currencies, and separators?
- How would you manage translation keys and fallback strategies?

## 15) Testing and Quality
- What testing strategy would you use (unit, component, integration, e2e)?
- Which parts are most critical to test first (table filtering, chart transforms)?
- How would you mock data for tests and avoid flaky tests?
- How would you add visual regression testing for the dashboard?
- How would you integrate CI to run tests pre-deploy?

## 16) Deployment and DevOps
- How do you deploy this project (Vercel)? What are the benefits?
- How would you add environment variables safely if a backend were added?
- How would you set up preview environments and feature branches?
- How do you monitor errors and performance after deploy?

## 17) Extensibility and Roadmap
- What features would you prioritize next (sorting, CSV export, dark mode, role-based views)?
- How would you add a budget forecasting module?
- How would you integrate with a real database (Supabase/Neon) or data warehouse?
- How would you add role-based dashboards (Finance vs Executive vs Ops)?
- How would you structure modules to keep the codebase maintainable at scale?

## 18) Tradeoffs and Alternatives
- Tailwind vs CSS Modules vs styled-components—why Tailwind here?
- Recharts vs Chart.js vs ECharts vs Visx—how would you choose for larger data?
- SWR vs React Query vs RSC data—when does each shine?
- Table implementations: simple table vs TanStack Table vs enterprise grids?
- App Router vs Pages Router—what influenced your choice?

## 19) Code Quality and Collaboration
- How do you enforce code style and consistency (ESLint, Prettier, conventions)?
- How do you document components and props for other developers?
- How do you plan tasks and avoid scope creep in UI-heavy work?
- How do you conduct code reviews for UI and accessibility changes?
- How do you communicate tradeoffs to stakeholders?

## 20) Deep Dives You Might Be Asked To Whiteboard
- Sketch the component hierarchy of the homepage and transactions page.
- Explain how you’d refactor to support server data and pagination.
- Show how you’d extract a chart hook to transform raw data for different chart types.
- Design a normalized schema for transactions with categories, vendors, and tags.
- Walk through converting a client component to a server component safely.

Use this list to rehearse concise, structured answers. Tie each answer to a concrete decision you made in this project, and mention what you would improve next and why.
