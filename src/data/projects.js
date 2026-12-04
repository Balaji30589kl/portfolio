// Case studies. Every figure here is taken from the project's own documentation
// or the resume. Order = order on the home page.

export const projects = [
  {
    slug: 'fitrack',
    name: 'FiTrack',
    kicker: 'Full-stack finance app',
    badge: 'Live',
    oneLiner:
      'A personal finance app I built, audited and rebuilt: from a first version with a NoSQL-injection login bypass to a hardened release with rotating sessions, exact money and 80 tests in CI.',
    stack: ['Next.js 16', 'React 19', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Playwright', 'GitHub Actions'],
    metrics: [
      { value: '80', label: 'automated tests (43 API, 37 E2E)' },
      { value: '16', label: 'security issues found and fixed' },
      { value: '26', label: 'live records upgraded by migrations' },
    ],
    links: {
      live: 'https://expense-tracker-frontend-ra6v.onrender.com/',
      code: 'https://github.com/Balaji30589kl/Expense-tracker',
    },
    meta: {
      role: 'Solo: design, build, audit, deploy',
      platform: 'Web · Render + MongoDB Atlas',
    },
    architecture: [
      { label: 'Next.js client', sub: 'Context + useReducer' },
      { label: 'Express API', sub: 'helmet · rate limit · requireAuth' },
      { label: 'MongoDB Atlas', sub: 'users · expenses · refreshtokens' },
    ],
    problem:
      'My first version worked, but when I audited it I found it was not safe: passwords were stored in plain text, the API trusted whatever user id the browser sent, and sending {"$ne": null} as the email and password logged you in as the first user in the database. Totals followed the active filter and page 1 showed the oldest items. I treated it as a production system and rebuilt it in two passes.',
    built: [
      'Sign-up, sign-in and password reset by email (single-use, 30-minute links that sign you out everywhere)',
      'Transactions with categories and dates; search, category and date-range filters; server-side pagination',
      'All-time totals via MongoDB aggregation, and monthly charts bucketed in the user’s time zone',
      'CSV export of the filtered view, dark mode with no flash on load',
    ],
    decisions: [
      {
        title: 'Sessions that can actually be revoked',
        problem:
          'A single 24-hour JWT could not be revoked: a copied token stayed valid for a day after sign-out.',
        solution:
          'A 15-minute access JWT plus a 7-day opaque refresh token, both in httpOnly cookies. The refresh token is stored only as a SHA-256 hash and rotated on every use. If a consumed token is presented again outside a 30-second grace window, the whole token family is revoked. On the client, concurrent 401s share one in-flight refresh so parallel requests never trip reuse detection.',
      },
      {
        title: 'Closing the NoSQL-injection login bypass',
        problem:
          'v1 ran findOne({ Email, Password }) with raw request values, so an object like {"$ne": null} matched any user.',
        solution:
          'Three independent layers: type validation rejects objects (400), Mongoose sanitizeFilter neutralises operators, and the password is never part of a query (look up by email, then bcrypt.compare). A test replays the exact payload and asserts a 400 with no cookie.',
      },
      {
        title: 'Authorization by default, not by memory',
        problem: 'The API read userId from the request body, so anyone could read or delete anyone’s data (IDOR).',
        solution:
          'Every transaction route sits behind one requireAuth middleware; identity comes only from the verified token and every query is scoped to it. Another user’s record returns 404, so its existence isn’t revealed.',
      },
      {
        title: 'Exact money and safe data migrations',
        problem: 'Floating-point rupees drift (0.1 + 0.2 ≠ 0.3), and Math.round(1.005 × 100) gives 100.',
        solution:
          'Amounts are stored as integer paise, converted only at the API edges, with the product rounded to 4 decimals first. Idempotent startup migrations use aggregation-pipeline updates; on the real deploy they upgraded 26 existing transactions, and a second run modifies nothing.',
      },
    ],
    verification: [
      '43 API integration tests (node:test + Supertest) against an in-memory MongoDB, including the injection payload, refresh-token reuse and cross-user isolation',
      '37 Playwright tests drive a production build in Chromium; the browser layer caught two bugs the API tests could not (typed input wiped during a save, a broken mobile layout)',
      'GitHub Actions runs server tests, client lint + build and the E2E suite on every push; npm audit reports 0 vulnerabilities in both apps',
      'The first deploy failed because the app refused to start without JWT_SECRET: fail-fast configuration doing its job',
    ],
    next: ['Budgets with alerts', 'An active-sessions page', 'CSRF tokens for cross-site cookies', 'A Redis-backed rate limiter'],
  },
  {
    slug: 'studynest',
    name: 'StudyNest',
    kicker: 'AI focus browser',
    badge: 'Patent filed',
    oneLiner:
      'A desktop browser for students that judges each page and each video before it renders, blocks distracting ones with an LLM, and keeps the lecture open. The method is filed as a patent.',
    stack: ['Electron', 'React', 'TypeScript', 'Node.js', 'Gemini', 'Claude', 'Vitest', 'Playwright'],
    metrics: [
      { value: '15% → 5%', label: 'classification failures after model racing' },
      { value: '2.2 s', label: 'average classification latency' },
      { value: '265', label: 'tests (158 unit, 107 end-to-end)' },
    ],
    links: {
      code: 'https://github.com/Balaji30589kl/StudyNest',
    },
    meta: {
      role: 'Co-inventor; drafted all 16 patent claims; built with Claude Code',
      platform: 'Desktop · Windows',
      patent: 'App. No. 202641144280, Indian Patent Office',
    },
    architecture: [
      { label: 'Tab navigation', sub: 'intercepted before render' },
      { label: 'Study policy', sub: 'block / allow lists, cache' },
      { label: 'AI gateway', sub: 'key · rate limit · daily cap' },
      { label: 'Gemini / Claude', sub: 'category + confidence' },
    ],
    problem:
      'Students study in the same browser where their distractions live. Site blockers are blunt: YouTube hosts the lecture and the comedy clip, so blocking it blocks the lesson and allowing it allows everything. Extensions run after the page has already appeared and can be switched off in two clicks. The browser needed to judge the specific page or video, before it is shown.',
    built: [
      'A complete everyday browser: tabs, omnibox with inline autocomplete, bookmarks, history, downloads, find in page, session restore, light and dark themes',
      'Study Mode: every navigation is checked; YouTube videos and searches are judged one by one; Shorts are always blocked',
      'Focus view inside allowed pages: hover previews off, YouTube video ads skipped, ads blocked on every site',
      'Insights: focus time, streaks, a 14-day chart and what was blocked',
    ],
    decisions: [
      {
        title: 'The AI predicts; fixed rules decide',
        problem: 'Letting a model answer “block or allow” makes behaviour opaque and impossible to tune.',
        solution:
          'The model returns a category and a confidence; a small pure function turns that into allow or block. Lists always win over AI. Which categories block, and the confidence threshold, live in policy files the gateway serves, so behaviour changes without shipping code.',
      },
      {
        title: 'Racing models to cut failures',
        problem:
          'Gemini’s free tier sometimes took 5–30 s; the app gave up at 6 s and kept a weak offline guess for 30 minutes. 3 in 20 checks failed.',
        solution:
          'The gateway races up to three models: the next one starts after 2.5 s or on an error, and the first schema-valid answer wins. Offline guesses now expire in 15 s to 2 minutes. Measured result: 1 failure in 20, at 2.2 s on average.',
      },
      {
        title: 'Failing closed, and keeping the key out of the app',
        problem: 'When the AI is slow or offline, an unidentified video should not slip through, and a key shipped in a desktop app can be extracted.',
        solution:
          'On video sites an unidentified video stays blocked. The provider key lives in a separate Node gateway that also rate-limits, caps daily use and caches verdicts per page. Page text is treated as untrusted data: the answer is forced into a JSON schema and validated again.',
      },
      {
        title: 'Debugging against the real web',
        problem: 'Every YouTube video was judged from an empty page, so even lectures were blocked.',
        solution:
          'YouTube answered background requests with a 429 CAPTCHA page that the code read as the video. Error pages and bot checks are now treated as refused, and titles come from YouTube’s official oEmbed endpoint.',
      },
    ],
    verification: [
      '158 Vitest unit tests: the policy decision, prompt and parsing, URL handling, focus rules and the gateway’s limits, cache and model racing',
      '107 Playwright checks drive the built app, including AI flows through the real gateway with the LLM stubbed, sandboxing and IPC security',
      'Features that depend on real sites (YouTube judging, ad skipping, Gemini latency) verified live in the running app',
    ],
    next: ['Deploy the gateway for shared use', 'Harder-to-quit sessions', 'Larger block and allow lists'],
  },
  {
    slug: 'stayscape',
    name: 'StayScape',
    kicker: 'Rental and booking platform',
    oneLiner:
      'An Airbnb-style marketplace in MVC: hosts list stays with photos and maps, guests review and book dates, and a booking is confirmed instantly only if no one holds an overlapping stay.',
    stack: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose 9', 'EJS', 'Passport.js', 'Joi', 'Cloudinary'],
    metrics: [
      { value: '6 → 1', label: 'simultaneous requests for the same dates → bookings' },
      { value: '63', label: 'scripted API checks, all passing' },
      { value: '3', label: 'validation layers: HTML5, Joi, Mongoose' },
    ],
    links: {
      code: 'https://github.com/Balaji30589kl/Stay_scape',
    },
    meta: {
      role: 'Solo: end to end',
      platform: 'Web · server-rendered MVC',
    },
    architecture: [
      { label: 'Browser', sub: 'EJS views' },
      { label: 'Express router', sub: 'auth → ownership → Joi' },
      { label: 'Controllers', sub: 'business rules' },
      { label: 'MongoDB', sub: 'listings · reviews · bookings' },
    ],
    problem:
      'A booking system has to be right about dates and money even when the browser lies and requests arrive at the same moment. Hiding a button is not authorization, and “check availability, then save” is not atomic.',
    built: [
      '15+ RESTful routes for listings, reviews, bookings and auth, with an MVC structure',
      'Cloudinary image uploads, MapTiler geocoding and a MapLibre map on every listing',
      'Category filters with pagination, star-rated reviews, “My Trips” and reservations for hosts',
      'Passport.js sessions with redirect-back after login',
    ],
    decisions: [
      {
        title: 'One rule for every overlap',
        problem: 'Stays can sit inside, around, before or after each other, and back-to-back stays must still work.',
        solution:
          'Two stays clash when existing.checkIn < new.checkOut and existing.checkOut > new.checkIn. Strict comparisons leave check-out day free for the next guest, and a compound index on listing and dates keeps the query fast.',
      },
      {
        title: 'Surviving simultaneous bookings',
        problem: 'Two requests can both pass the availability check before either saves.',
        solution:
          'After saving, a hasEarlierConflict() check keeps only the earliest booking (ObjectIds increase over time) and tells the other guest the dates were just taken. Six simultaneous requests produced exactly one booking.',
      },
      {
        title: 'Never trusting the client',
        problem: 'A user could edit the form to send totalPrice=1, or call the booking route for their own listing.',
        solution:
          'Price is always nights × listing price on the server; the host comes from the listing. Middleware enforces ownership, author-only review deletion and “owners can’t book themselves”. Login redirects accept same-site paths only, so ?redirect=//evil.com is ignored.',
      },
      {
        title: 'Reading the upgrade notes',
        problem: 'Several bugs came from behaviour that older tutorials still show.',
        solution:
          'Date.now() in a schema default ran once at startup (every review had the same timestamp); === never matches ObjectIds; Express 5 rejects ‘*’ routes; Passport 0.6 wipes the session on login. Each was fixed and documented.',
      },
    ],
    verification: [
      '63 scripted checks across four suites against the running server and a real MongoDB: missing records, overlap and back-to-back rules, past dates, owner block, simultaneous requests, cancellation rules and cascade delete',
      'Caught a stale Windows process still serving port 8081, which made fixed code look broken: now I confirm which process owns the port before testing',
    ],
    next: ['MongoDB session store', 'Transactions on a replica set', 'Greyed-out booked dates in the picker', 'Jest + Supertest suite', 'Deployment'],
  },
  {
    slug: 'shoppinghub',
    name: 'ShoppingHub',
    kicker: 'Multi-role e-commerce',
    oneLiner:
      'A marketplace for customers, sellers and an admin: a React SPA on a layered Spring Boot API with stateless JWT and role-based access over MySQL. Checkout can’t oversell the last unit.',
    stack: ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'JPA / Hibernate', 'MySQL', 'React 19', 'JUnit 5'],
    metrics: [
      { value: '40', label: 'automated tests, incl. a concurrency test' },
      { value: '21 → 1', label: 'HTTP calls to render the cart' },
      { value: '24', label: 'REST endpoints across 3 roles' },
    ],
    links: {
      code: 'https://github.com/Balaji30589kl/online-shopping',
    },
    meta: {
      role: 'Solo: full stack',
      platform: 'Web · Spring Boot + React',
    },
    architecture: [
      { label: 'React SPA', sub: 'Axios + interceptors' },
      { label: 'Security chain', sub: 'JWT filter · URL rules' },
      { label: 'Services', sub: '@Transactional rules' },
      { label: 'MySQL', sub: 'InnoDB row locks' },
    ],
    problem:
      'A review of my first version found the JWT was issued at login but never verified, so every endpoint was open. Clients sent their own user id, anyone could register as ADMIN, one endpoint returned password hashes, and checkout had no locking. I rebuilt it around correctness.',
    built: [
      'Customers: browse, search, stock-checked cart, checkout with shipping address, order history and cancellation',
      'Sellers: manage their own products and see a sales report',
      'Admin: revenue and order dashboard, order lifecycle management, product moderation, user list',
    ],
    decisions: [
      {
        title: 'Checkout as one ACID transaction',
        problem: 'With stock = 1, two simultaneous checkouts could both read 1 and both place an order (a lost update).',
        solution:
          'Each product row is read with SELECT … FOR UPDATE inside a single transaction. Cart lines are sorted by product id first, so every transaction takes locks in the same order and deadlocks can’t form. Every line is validated before any write.',
      },
      {
        title: 'Three levels of authorization',
        problem: 'Two sellers share a role but must not edit each other’s products.',
        solution:
          'URL rules in the security config, @PreAuthorize on controller methods, and ownership checks in services. No endpoint accepts a user id; it comes from the signed token, and another user’s order returns 404.',
      },
      {
        title: 'History that never changes',
        problem: 'Re-pricing or deleting a product would rewrite or break past orders.',
        solution:
          'Order lines snapshot the product name and unit price at checkout, products are soft-deleted, and orders follow a state machine that restocks on cancellation. Money is BigDecimal and DECIMAL(10,2).',
      },
      {
        title: 'Removing the N+1 queries',
        problem: 'The cart made one HTTP request per product: 20 items meant 21 calls.',
        solution:
          'The cart endpoint returns lines already joined with product data in two SQL queries; order history uses a constant number of batched queries however many orders there are.',
      },
    ],
    verification: [
      '40 tests run on in-memory H2 in MySQL mode: unit tests for JWT and the order state machine, and MockMvc integration tests through the real security filter chain',
      'A two-thread test races for the last unit behind a CountDownLatch and asserts exactly one order and zero stock',
      'Atomic rollback, IDOR attempts, tampered tokens and illegal status transitions are all covered',
    ],
    next: ['Payments with signed webhooks', 'Pagination', 'Flyway migrations with foreign keys', 'Refresh tokens', 'Testcontainers'],
  },
  {
    slug: 'ai-trading-dashboard',
    name: 'AI Trading Dashboard',
    kicker: 'Trading simulator + LSTM forecasting',
    oneLiner:
      'Three services: a React dashboard, an Express API with JWT, and a FastAPI service that trains a PyTorch LSTM per stock on demand to forecast the next day’s close.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI', 'PyTorch'],
    metrics: [
      { value: '20 / 20', label: 'parallel BUYs applied, none lost' },
      { value: '0', label: 'oversells from 30 parallel SELLs on 20 shares' },
      { value: '~0.1 s', label: 'cached forecast (first one trains in ~10 s)' },
    ],
    links: {
      code: 'https://github.com/Balaji30589kl/stock-trading',
    },
    meta: {
      role: 'Solo: all three services',
      platform: 'Web · polyglot services',
    },
    architecture: [
      { label: 'React dashboard', sub: 'JWT in requests' },
      { label: 'Express gateway', sub: 'auth · orders · proxy' },
      { label: 'FastAPI', sub: 'cache → disk → train' },
      { label: 'PyTorch LSTM', sub: 'Yahoo Finance data' },
    ],
    problem:
      'Learners can’t safely experiment with real money, and forecasting work usually stays in notebooks. I wanted a simulator whose portfolio stays correct under concurrent orders, wired to a real model served behind a secure API.',
    built: [
      'Register and log in; simulated BUY and SELL orders that maintain holdings with weighted average cost',
      'Order history, holdings with P&L and a portfolio summary',
      'One-click forecasts from the watch list: predicted close, test RMSE, a 6-month chart and the correct currency',
    ],
    decisions: [
      {
        title: 'Atomic orders without transactions',
        problem: 'Read-modify-write in JavaScript lost updates, and the standalone MongoDB had no multi-document transactions.',
        solution:
          'A BUY is one upsert with an aggregation-pipeline update, so MongoDB computes quantity and weighted average from stored values. A SELL filters on qty ≥ n and decrements in the same step. A unique index plus one retry settles racing first purchases, and compensating actions undo the first write if the second fails.',
      },
      {
        title: 'Leakage-free evaluation',
        problem: 'Fitting the scaler on the full series lets the test period shape the training inputs.',
        solution:
          'Min-max bounds are fitted only on the training period; windows are split 80/20 in time order with validation-based early stopping.',
      },
      {
        title: 'A bug that throws no error',
        problem: 'Early stopping “restored” the latest weights, not the best ones.',
        solution:
          'state_dict().copy() shares tensors with the live model, which Adam updates in place. Switching to deepcopy froze the best epoch; a model-version bump retrains old artifacts.',
      },
      {
        title: 'Errors mapped by status, not text',
        problem: 'An invalid ticker came back as 502, and an encoding crash came back as 400.',
        solution:
          'The backend maps the AI service’s HTTP status (4xx → 400, 5xx → 502, timeout → 504), and UnicodeError is caught before ValueError, of which it is a subclass.',
      },
    ],
    verification: [
      '20 concurrent one-share BUYs gave a quantity of exactly 20; 30 concurrent SELLs against 20 shares accepted exactly 20',
      'Forecasts verified for AAPL (USD) and RELIANCE.NS (INR); invalid and blank symbols return 400',
      'Watch-list prices are reference values and forecasts are educational; the app says so',
    ],
    next: ['Compare against a naive baseline', 'Background training queue', 'Replica-set transactions', 'Automated tests and CI'],
  },
];

export const otherWork = [
  {
    name: 'BN Diagnostics',
    note: 'Freelance landing page for a diagnostic lab, with WhatsApp chat and appointment booking.',
    stack: 'HTML · CSS · JavaScript',
    live: 'https://bn-diagnostic.vercel.app/',
    code: 'https://github.com/Balaji30589kl/BN-Diagnostic',
  },
  {
    name: 'Radha Tiffins',
    note: 'Freelance ordering site for a home tiffin service for hostel and PG students.',
    stack: 'React · Tailwind CSS',
    live: 'https://radhatiffins.vercel.app/',
    code: 'https://github.com/Balaji30589kl/Radha-Enterprise',
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
