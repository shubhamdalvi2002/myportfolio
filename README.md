# Personal Portfolio (`myportfolio`)

Personal portfolio website for **Shubham Dalvi** (`shubhamdalvi2002/myportfolio`), showcasing his background in Computer Science, full-stack web development, data analytics, and mutual fund distribution.

> **Current Status:** `Personal Portfolio v0.1 — P01 Candidate, Pending Independent Audit`.  
> This project is undergoing phase-wise development. Phase P01 focuses strictly on critical corrections, security/configuration cleanup, link hygiene, contact form accessibility, and documentation stabilization.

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
- **Build Tool:** Vite (`^6.2.0`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)
- **Animations:** Motion (`motion`)
- **3D Visuals:** Three.js (`three`), React Three Fiber (`@react-three/fiber`), React Three Drei (`@react-three/drei`)
- **Icons:** Lucide React (`lucide-react`)

---

## Prerequisites

- **Node.js:** `^18.0.0 || ^20.0.0 || >=22.0.0` (matches installed Vite 6 engine requirements; TypeScript requires `>=14.17`).
- **npm:** Included with Node.js.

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

- Submitting a valid form builds a `mailto:` link and asks your device's default email app to open a pre-filled draft addressed to `shubhamdalvi7218@gmail.com`.
- You must review and press **Send** manually in your email app.
- No enquiry data is stored in `localStorage` or transmitted automatically.
- If no email app is configured on your device, use the direct **Personal Email**, **Business Email**, or **WhatsApp** links next to the form.

---

## Known Limitations

- **No server-side email delivery:** Relies on a local/default email client for the contact form.
- **External Google Drive assets:** Resume, portrait image, and several certificates link to Google Drive; availability depends on each file's sharing permissions and owner verification.
- **Duplicate certificate URL pending verification:** *Building LLM Apps & Agents (LangChain)* and *Building Professional Demeanor* currently point to the same Google Drive file URL (`1PCNbeYBhx37Hghim0y-v4XsXGPztNdQL`).
- **Dual 3D Canvas instances:** Both `Global3DBackground.tsx` and `Scene3D.tsx` remain active in P01 to preserve existing visuals; optimization is deferred to a later phase.
- **Unused component:** `src/components/TiltCard.tsx` is present in the repository but not currently imported.
- **Responsive mobile navigation & career content updates:** Reserved for subsequent phases (P02+).
- **Unverified external URLs:** External links and Google Drive files were not live-tested for HTTP accessibility during P01.

---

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

