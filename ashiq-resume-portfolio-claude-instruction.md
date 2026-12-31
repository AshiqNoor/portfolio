# Instruction for Claude — Ashiq's Resume + Portfolio Site

Build me a static resume + portfolio website, conceptually similar to my
colleague's two sites — https://kawsarbinsiraj.github.io/portfolio (one-page
portfolio) and https://kawsarbinsiraj.github.io/resume/frontend/
(role-targeted resume hub with cover-letter tools) — but with my own design
identity and my own content, modernized. Do NOT copy his text, layout
pixel-for-pixel, or personal data. Do NOT copy his weak points: percentage
skill bars, hover-only project cards, framework-tourism/toy projects,
15 social icons, personal photo gallery, required-phone contact form.

## Owner facts (use ONLY these — never invent skills, years, or projects)

- Name: Muhammad Ashiq An Noor
- Location: Khilkhet, Dhaka-1229, Bangladesh
- Email: ashiq440@gmail.com | Phone: +880 1751-805184
- GitHub: github.com/AshiqNoor | LinkedIn: linkedin.com/in/ashiq-an-noor
- Current role: Software Engineer (Flutter), Riseup Labs, Dhaka — Nov 2022–Present
- Earlier: Project Coordinator, Ezze Technology Limited (Jun 2021–Feb 2022);
  Software Engineer, Projanmo IT (Pvt.) Ltd (Feb 2016–Oct 2018, WinForms/C# desktop apps)
- Education: B.Sc. CSE, University of Asia Pacific, CGPA 3.44 (2014);
  HSC GPA 3.60 (2009); SSC GPA 4.56 (2007)
- Languages: Bangla (native), English (working proficiency), Hindi (elementary)
- Core skills (confirmed): Flutter, Dart, Android & iOS cross-platform, Provider,
  Riverpod, MVVM, Clean Architecture, Repository Pattern, REST APIs (Dio/HTTP),
  JSON, biometric/PIN/session authentication, payment gateway & third-party SDK
  integration, SQLite, Hive, SharedPreferences, offline-first sync, Firebase
  (Auth, Firestore, FCM, Crashlytics, Analytics), Google Play Console &
  App Store/TestFlight releases, Git (GitHub/GitLab), Postman, Figma,
  Android Studio, VS Code, Material Design, responsive UI
- Projects (confirmed):
  1. trainr — AI fitness coaching platform (client Think37 Ltd, via Riseup Labs):
     AI coach, challenges, gamification (XP/streaks/leaderboards), Apple Health /
     Google Fit sync, subscription payments. Ongoing, iOS & Android.
  2. U-Report — youth-feedback app on RapidPro, offline survey capture + sync.
  3. Out of School Children in BD (UNICEF) — assessment data-entry, role-based login.
  4. Adolescent Nutrition Reporting — teacher reporting app.
  5. ZeroSum: Math Tile Rush — personal project, independently published on
     Google Play under GlitchCore Studios (Oct 2026): in-app purchases,
     Crashlytics/Analytics, Play Console release management. NEVER mention earnings.
  6. Grido for Facebook — photo-editing app (Riseup Labs).
  7. VOIDHEX — personal project in development: 4-player online multiplayer
     hex-grid battle game, Unity WebGL, browser-playable, live at
     glitchcorestudios.itch.io/voidhex. Mark as "in development / playable prototype".

## Role tabs (7) — NO cybersecurity tab

1. Flutter Developer (default landing role)
2. Native Android Developer
3. iOS Developer
4. Full Stack Developer (Flutter + Node.js backend)
5. UI/UX Designer (mobile app design, Figma)
6. AI Engineer (building with AI tools/APIs, AI-assisted development)
7. Game Developer (Unity, published Play Store game)

IMPORTANT honesty rule: for Native Android, iOS, Full Stack/Node, Design and
AI Engineer, I have not given you detailed proof points yet. Build those tabs
from the confirmed facts above (e.g. iOS = Flutter iOS delivery + TestFlight +
Apple Health sync; Design = Figma + responsive Material UI in shipped apps;
AI = trainr AI features + daily AI-assisted workflow with Claude Code).
Where a claim needs my confirmation, put a visible TODO comment in the data
file and ask me — do not invent years of experience, employers, or metrics.
Each role tab changes: headline, keyword tagline, skill groups, summary,
experience bullet framing, principles section, and cover-letter templates.
Name, contact, education, employers/dates and projects stay constant.

## Site structure — two parts, one site

Static site, no backend, no login. Plain HTML/CSS/JS or a light static setup
for GitHub Pages. Repo already created: https://github.com/AshiqNoor/portfolio
(public, branch main, README only) — clone it and build inside it.
Live URLs will be https://ashiqnoor.github.io/portfolio/ (portfolio home) and
https://ashiqnoor.github.io/portfolio/resume/ (resume hub), so all internal
links/assets must work under the /portfolio/ subpath (use relative paths).
One shared data file (profile + role variants + projects) so editing content
never means editing pages by hand.

### Part A — Portfolio home (like his /portfolio, modernized)

One-page narrative, visible top nav (not hamburger-only on desktop):
Hero → Featured Work → Projects → Skills → Experience → Contact.

- Hero: my name, "Flutter & Game Developer", one-line specialty
  (production apps + published games), location Dhaka, clear CTAs:
  "View Work", "Play VOIDHEX" (itch.io link), "Resume" (Part B).
  Only GitHub + LinkedIn + email icons — no icon wall.
- Featured work (3–4 case-study cards, always-visible title/description/
  tech chips/platform — never hover-only): trainr, ZeroSum (Google Play),
  VOIDHEX (playable prototype), U-Report/UNICEF apps.
- Projects grid with filter chips matching my 7 roles (Flutter / Android /
  iOS / Full Stack / Design / AI / Games). Cards show role, year, platform,
  outcome line, and links where they exist.
- Skills: grouped chips backed by shipped work — NO percentage bars.
- Experience timeline with achievement bullets (from facts above).
- Contact: email + LinkedIn + short form (mailto-based is fine);
  phone NOT required in the form. Ask me before showing my phone publicly.
- Design: modern, generous spacing, one accent color, deliberate light or
  dark theme (propose one; dark suits the game side). Mobile-first,
  touch/keyboard accessible, no illustration-over-text overlap.

### Part B — Resume hub (like his /resume/, at /resume/)

- Routes per role: /resume/flutter/ /resume/android/ /resume/ios/
  /resume/fullstack/ /resume/design/ /resume/ai-engineer/ /resume/game-dev/
  ; /resume/ redirects to /resume/flutter/.
- Top bar: role switcher (segmented pills) + "Print as PDF" button +
  link back to portfolio home.
- Document tabs per role (hash-based, deep-linkable):
  Resume (default) · Email Cover Letter (#email) · Text Cover Letter (#text)

## Cover-letter tools (same idea as reference, improved)

- Three inputs: Company, Hiring Manager, Position (optional override,
  placeholder = role default title).
- Live substitution into greeting, subject, body — no Generate button.
- Defaults: [Company Name], "Hiring Manager", role default position.
- Inputs persist in localStorage and are shared across tabs and role pages.
- Email tab: Subject block with "Copy Subject", Email Body block with
  "Copy Email". Subject pattern: "Application for {Position} — Muhammad
  Ashiq An Noor ({role keywords})".
- Text tab: plain-text letter for job-portal text boxes, "Copy Text",
  live word/character count.
- Improvement over reference: make the preview an editable textarea so I can
  tweak wording before copying (edits reset when inputs change — warn me).
- Copy buttons show transient "Copied ✓" feedback. Copied text must be clean
  plain text with proper line breaks.

## CV format — pretty on screen, ATS-safe in print

- Screen: clean minimal document look, white sheet on light background,
  my own accent color (not a copy of the reference), no photo, no skill
  bars, no tables, no text inside images.
- Print/PDF (@media print) MUST be ATS-friendly:
  - Single column, contact block at the very top under my name
  - Standard headings only: Professional Summary, Core Skills,
    Professional Experience, Projects, Education, Languages
  - Reading order = visual order; selectable/searchable text
  - Hide nav, tabs, inputs, buttons; A4 margins; sensible page breaks
  - Fits 2 pages max per role
- Print button prints whichever document tab is active (resume or letter).

## Deliverables & workflow

1. First show me: proposed design (colors/type), the data file with all
   7 role contents, and your TODO questions for unconfirmed claims.
   Wait for my approval before building all pages.
2. Then build, and give me a local preview I can open myself
   (e.g. python3 -m http.server) — I verify visually, not just "done".
3. Test: portfolio home (filters, links, mobile), every role tab, both
   cover-letter tabs, copy buttons, print preview of resume + letter.
4. Finally: GitHub Pages deploy steps for my AshiqNoor account
   (I log in myself; never ask for my password or token).
