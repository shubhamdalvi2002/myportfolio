# Personal Portfolio (`myportfolio`)

Personal portfolio website for **Shubham Dalvi** (`shubhamdalvi2002/myportfolio`), showcasing his background in Computer Science, full-stack web development, data analytics, and mutual fund distribution.

> **Current Status:** `Phase P01.3 — Final Corrective Implementation Complete, Pending Independent Audit` (partial — pending owner-supplied URLs for unresolved external links and live browser testing).  
> This project is undergoing phase-wise development. Phases P01, P01.1, and P01.3 cover critical corrections, dependency security updates, runtime compatibility, contact form reliability/accessibility, link verification corrections, and documentation stabilization.

---

## Sections

- **Hero & Navigation:** Introduction, section anchor links, resume link, and contact shortcut.
- **Biography (About):** Overview, profile portrait, status, interests, and academic coursework.
- **Skills:** Categorized skill overview across Development, Data & Logic, Finance, and Business.
- **Selected Works (Projects):** Showcasing [FinAura Capital](https://finncap-in.vercel.app/).
- **Experience & Education:** FinAura Capital (Mutual Fund Distributor), CodTech IT Solutions Pvt. Ltd. (Data Analytics Intern), Peakprosys Solutions Pvt. Ltd., Pune (Data Analytics Intern — 120-Hour OJT), and academic history.
- **Certifications:**
  - **Business & Financial Credentials:** NISM Series V-A: Mutual Fund Distributors, NJ Wealth Partner, Financial Markets (Yale University).
  - **Academic & Technical Certifications:** 5-Day AI Agents: Intensive Vibe Coding Course With Google, 120-Hour Data Analytics OJT (Nowrosjee Wadia College), Building LLM Apps & Agents (LangChain), Building Professional Demeanor, Full Stack Development (Meta), Cloud Practitioner (AWS), C, C++ & DSA (Technorbit Infosystem).
- **Contact & Footer:** Direct email, WhatsApp, social/platform links, and a `mailto:`-based email draft form.

---

## Tech Stack

- **UI Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript (`~5.8.2`)
- **Build Tool:** Vite (`^6.4.6`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)
- **Animations:** Motion (`motion`)
- **3D Visuals:** Three.js (`three`), React Three Fiber (`@react-three/fiber`), React Three Drei (`@react-three/drei`)
- **Icons:** Lucide React (`lucide-react`)

---

## Prerequisites

- **Node.js (minimum required):** `>=22.12.0` (derived from final dependency tree: `camera-controls` requires `>=22.0.0`, `@vitejs/plugin-react` requires `^20.19.0 || >=22.12.0`, `@tailwindcss/oxide` requires `>=20`, `vite` requires `^18.0.0 || ^20.0.0 || >=22.0.0`).
- **npm (minimum required):** `>=10.5.1` (required by `camera-controls`).
- **Tested in this P01.1 environment:** Node.js `v22.24.0` and npm `10.9.9`. *(Node.js 24.24.0 / npm 11.21.3 were cited in a prior independent audit and were not re-tested during P01.1.)*
- Node.js 18 and 20 are **not** supported by the final dependency tree.

Check your installed runtime versions:

```bash
node --version
npm --version
```

---

## Installation & Commands

1. Clone the repository:
   ```bash
   git clone https://github.com/shubhamdalvi2002/myportfolio.git
   cd myportfolio
   ```

2. Install dependencies cleanly from the lockfile:
   ```bash
   npm ci
   ```
   *(If `npm ci` cannot be used in a constrained environment, run `npm install`.)*

3. Start the local development server (port 3000):
   ```bash
   npm run dev
   ```
   > **Security note:** `npm run dev` passes `--host=0.0.0.0` so preview environments (such as Google AI Studio) can reach the server. Do not expose the development server directly to the public internet.

4. Run TypeScript type verification:
   ```bash
   npm run lint
   ```

5. Build the production bundle into `dist/`:
   ```bash
   npm run build
   ```

6. Preview the production build locally:
   ```bash
   npm run preview
   ```

7. Clean build artifacts:
   ```bash
   npm run clean
   ```

---

## Environment Variables

No environment variables are required to build or run this static client-side application.

- `.env.example` notes the optional development-only `DISABLE_HMR` flag supported by `vite.config.ts`.
- Never place secret API keys in client-side Vite variables (`VITE_*`) or Vite `define` injections.

---

## Contact Form Behavior

The enquiry form in `src/components/Contact.tsx` does **not** use a backend, database, or third-party email service.

- **Validation:**
  - **Name:** Required non-empty trimmed value (single-character and international/Unicode names accepted), max 100 characters.
  - **Email:** Required, trimmed, max 254 characters, rejects whitespace and malformed domains (including consecutive dots like `audit@foo..com`), and integrates native browser `type="email"` validity checks.
  - **Mobile Number:** Required, supports spaces, single hyphens between digits, and balanced non-nested parentheses; rejects alphabetic characters, `00` international prefixes, `(+...)` prefixes, duplicate country codes (e.g. `+91 +91 ...`, `91 98765 43210`, `919876543210`, `1 202 555 0123`), unbalanced/empty parentheses, and leading/trailing/consecutive hyphens. Requires at least 6 local digits and enforces a maximum of **15 total digits** including the selected country calling code. Single pasted matching `+code` prefixes are normalized before building the `mailto:` draft.
  - **Message:** Required non-empty trimmed value (short messages accepted), max 1,500 characters.
  - Basic phone formatting validation does not verify whether a number is active or owned by the submitter.
- **Draft handoff:** Submitting a valid form encodes and builds a `mailto:` link inside a `try / catch / finally` block and requests your device's default email app to open a pre-filled draft addressed to `shubhamdalvi7218@gmail.com`. Encoding errors (such as lone UTF-16 surrogates) and DOM errors are caught gracefully without clearing the form.
- **Manual sending:** You must review and press **Send** manually in your email app. The form cannot verify email delivery or receipt.
- **Cleanup & privacy:** The temporary anchor element is always removed in a `finally` block (including if encoding or clicking throws an exception). No enquiry data is stored in `localStorage` or transmitted automatically.
- **Fallback:** User-entered details remain in the form if opening the email app fails. If no email app is configured, use the direct **Personal Email**, **Business Email**, or **WhatsApp** links next to the form.

---

## Known Limitations & Owner Verification Required

- **No server-side email delivery:** Relies on a local/default email client for the contact form.
- **Building Professional Demeanor certificate link removed (`OWNER VERIFICATION REQUIRED`):** The duplicate Google Drive URL (`1PCNbeYBhx37Hghim0y-v4XsXGPztNdQL`) was confirmed to point to the **LangChain** certificate (`Hands-On Course On Building LLM Applications And Agents Using LangChain Modern Education Society's Certificate_Horizontal.pdf`). That mismatched URL was removed from *Building Professional Demeanor* while preserving the credential card intact until the owner supplies the correct certificate URL.
- **FinAura Capital URL returned HTTP 404 (`OWNER VERIFICATION REQUIRED`):** Automated check against `https://finncap-in.vercel.app/` returned HTTP `404` (and `https://finnauracapital.vercel.app/` also returned `404`). Original URL was preserved pending owner confirmation.
- **Technorbit Infosystem Drive folder requires sign-in (`OWNER VERIFICATION REQUIRED`):** Automated check against `https://drive.google.com/drive/folders/1-DvHp9mx92ro-kA-Z7szBuY_C1o0QE5Q?usp=drive_link` returned a Google Drive sign-in page (`Google Drive: Sign-in`). Owner should enable public link sharing or supply a direct certificate file URL.
- **Opaque certificate filenames:** `1fi06Zx_LdSYEOmeaOl--j0zKu7jXyUIE` (`8B81B473-0FB5-4D84-8834-AF811B48B38D.jpg`) and `1hlfNWQ6xsbqC9k2_7nz6-tqvbpQHnnS2` (`certificate-3B5986A38022D6CC.pdf`) returned HTTP 200 without descriptive titles; owner visual check recommended.
- **5-Day AI Agents link:** Points to the general Google Developers event badge page (`https://developers.google.com/profile/badges/events/cloud/five-day-ai-agents`), HTTP 200. Owner should confirm if a personal badge URL is preferred.
- **LinkedIn profile:** Returned HTTP `999` to automated requests (standard bot blocking); manual browser check recommended.
- **Dual 3D Canvas instances:** Both `Global3DBackground.tsx` and `Scene3D.tsx` remain active to preserve existing visuals; optimization is deferred to a later phase.
- **Unused component:** `src/components/TiltCard.tsx` is present in the repository but not currently imported.
- **Mobile navigation, Hero buttons & career content updates:** Reserved for subsequent phases (P02+).

---

## P01.3 Changelog

- **P01.3-C1 (Intermediate phone input responsiveness):** Stacked Email and Mobile Number as full-width rows inside the contact form card (`grid-cols-1 gap-8`), refined outer column gap at `lg` (`gap-16 xl:gap-24`), and tuned card padding (`p-5 sm:p-8 xl:p-12`) with `min-w-0` so the phone `<input>` stays >= 216px wide across 320px–1440px+ instead of collapsing to ~23px at `1024px`.
- **P01.3-C2 (International phone formatting & duplicate prefix validation):** Rejected `(+...)` and `00` IDD prefixes, extra `+` symbols, unbalanced/nested/empty parentheses, leading/trailing/consecutive hyphens, `+10` prefix collisions, and duplicate country codes (including `+91 +91 ...`, `+91 91 ...`, `+91919876543210`, `91 98765 43210`, `1 202 555 0123`, `44 7911123456`) while continuing to accept legitimate local numbers (such as 10-digit Indian numbers starting with `91`) and normalize single matching `+code` prefixes.
- **P01.3-C3 (`mailto:` encoding exception handling):** Moved `encodeURIComponent` and `mailto:` URL construction into `buildMailtoUrl` invoked inside the `try / catch / finally` block so malformed input (e.g., lone UTF-16 surrogates causing `URIError`) shows the fallback error state without crashing or clearing form data.
- **P01.3-C4 (Submit button hover contrast):** Updated the contact form submit button hover background from `hover:bg-accent` (`#6366f1`, `4.47:1` with white text) to `hover:bg-indigo-600` (`#4f46e5`, `6.29:1` with white text) to meet WCAG AA contrast while preserving the indigo palette.
- **P01.3-C5 (Verified external link correction):** Removed the confirmed-wrong duplicate LangChain URL from *Building Professional Demeanor* in `src/components/Experience.tsx` (preserving the card intact). Re-checked all external links and documented owner-dependent items including the `Google Drive: Sign-in` restriction on the Technorbit folder and HTTP `404` on FinAura Capital.

## P01.1 Changelog

- **P01-R01 (Dependencies):** Applied compatible non-breaking security updates (`npm audit fix` without `--force` and updated optional peer `tsx` to `4.23.16` in `package-lock.json`), bringing `npm audit` from **11 vulnerabilities** (2 critical, 4 high, 3 moderate, 2 low) down to **0 vulnerabilities**. Updated `vite` range in `package.json` to `^6.4.6`. Documented dev server `--host=0.0.0.0` exposure note.
- **P01-R02 (Runtime engines):** Added `"engines": { "node": ">=22.12.0", "npm": ">=10.5.1" }` to `package.json` matching the final dependency tree and updated `README.md` prerequisites (removed inaccurate Node 18 claim) with runtime verification commands.
- **P01-R03 (Email validation):** Replaced permissive regex with strict domain/local-part validation rejecting consecutive dots and whitespace while supporting aliases/subdomains, integrated native `checkValidity()` check.
- **P01-R04 (Minimum lengths):** Removed artificial minimum length restrictions on Name (was 2) and Message (was 10); retained non-empty trimmed checks and max limits (100 / 1,500).
- **P01-R05 (Phone validation):** Updated phone normalization to include the selected country code in the 15-digit international cap, strip matching leading country code to prevent duplication, reject mismatched `+` prefixes and alphabetic input, and pass normalized phone numbers to the `mailto:` draft.
- **P01-R06 (Mobile contact form):** Adjusted contact form card padding (`p-5 sm:p-8 md:p-12`), stacked country code selector and phone input on narrow screens (`flex-col sm:flex-row`), and added `min-w-0`/`break-words` so the phone field remains comfortably usable at 320px without altering the desktop layout.
- **P01-R07 (Contact form accessibility):** Raised label contrast from `text-white/30` (~2.71:1) to `text-white/65` (~8.20:1 on `#141415`), placeholders to `placeholder:text-white/50` (~5.33:1), helper/counter text to `text-white/60`–`text-white/65`, status notice to `text-white/80`, and inline errors to `text-rose-300` (~9.74:1) with `AlertCircle` icons and border cues.
- **P01-R08 (`mailto:` cleanup):** Refactored temporary anchor handling with `try / catch / finally` so the element is always removed even if clicking throws, kept user inputs intact on error, and updated status wording accurately.
- **P01-R09 (Link verification):** Performed read-only HTTP checks on resume, portrait, certificates, Google badge, FinAura Capital, GitHub, LinkedIn, and WhatsApp. Confirmed `1PCNbeYBhx37Hghim0y-v4XsXGPztNdQL` is the LangChain certificate PDF and flagged *Building Professional Demeanor* and `https://finncap-in.vercel.app/` (HTTP 404) for owner verification.

## P01 Changelog

- Removed unused `process.env.GEMINI_API_KEY` frontend injection and `loadEnv` call from `vite.config.ts`.
- Updated `.env.example` to remove obsolete `GEMINI_API_KEY` and `APP_URL` entries.
- Renamed package in `package.json` from `react-example` to `shubham-dalvi-portfolio` (kept `private: true`, version `0.1.0`).
- Removed unused packages (`@google/genai`, `dotenv`, `express`, `@types/express`, `tsx`, `autoprefixer`) and removed duplicate `vite` entry from `dependencies`.
- Removed unused imports (`Mail` in `Navbar.tsx`, `useMemo` in `Global3DBackground.tsx`, `MeshWobbleMaterial` in `Scene3D.tsx`, `useRef` in `TiltCard.tsx`).
- Upgraded all `target="_blank"` external links to `rel="noopener noreferrer"`.
- Removed non-functional `#` Privacy and Terms placeholder links from `Footer.tsx` and added `type="button"` to the Back to top button.
- Corrected the clone URL in `README.md` to `https://github.com/shubhamdalvi2002/myportfolio.git`.
- Upgraded `Contact.tsx` form accessibility and reliability (unique IDs, `htmlFor`, `sr-only` country code label, `autoComplete`, input trimming, length limits, inline validation with `role="alert"` and `aria-invalid`, focus management, visible `focus-visible` indicators, honest `Open Email Draft` button and explanation).

---

## Resume & Links

- **Resume:** [View Resume on Google Drive](https://drive.google.com/file/d/17hDO7wmTr5IQKWvnEmdTe7nP7DNp9fmk/view?usp=drive_link)
- **FinAura Capital:** [finncap-in.vercel.app](https://finncap-in.vercel.app/)
- **Personal Email:** [shubhamdalvi7218@gmail.com](mailto:shubhamdalvi7218@gmail.com)
- **Business Email:** [finnauracapital@gmail.com](mailto:finnauracapital@gmail.com)
- **WhatsApp:** [+91 72189 18236](https://wa.me/917218918236)
- **LinkedIn:** [Shubham Dalvi](https://www.linkedin.com/in/shubham-dalvi-8bb31624b/)
- **GitHub:** [shubhamdalvi2002](https://github.com/shubhamdalvi2002)

