# Mine — Interactive Terminal Portfolio

> Interactive CLI-style developer & quantitative researcher portfolio for **Raghav Sharma** (`@raghav-sharma-ai`).

**Live Site:** [https://raghavsharma-nine.vercel.app](https://raghavsharma-nine.vercel.app)

Built with React, TypeScript, Vite, and Tailwind CSS, **Mine** simulates a responsive Linux/macOS terminal right in the browser — complete with a virtual filesystem, interactive commands, 7 switchable color themes, mini-games, Easter eggs, and a built-in downloadable Resume PDF.

---

## Features

- **Interactive Shell**: Explore using terminal commands (`help`, `whoami`, `projects`, `cd <project-id>`, `skills`, `experience`, `education`, `achievements`, `ls`, `tree`, `cat`, `nano`, `history`, `neofetch`, `time`, `ping`, `contact`, `clear`).
- **Virtual Filesystem**: Navigate directories (`~`, `~/projects`, `~/projects/quant`, `~/projects/ai-ml`, `~/projects/systems`, `~/projects/web`) and inspect files with `ls`, `tree`, `cd`, `back`, `cat`, and `nano`.
- **7 Clickable Themes**: Run `theme` to pick from `default`, `dracula`, `hacker`, `cyberpunk`, `nord`, `amber`, and `light` — or type `theme <name>` directly with `Tab` autocomplete.
- **Native Mini-Games**:
  - `play tictactoe` — Local PvP or unbeatable **Pro AI** (Minimax algorithm).
  - `play snake` — Classic Snake with keyboard arrows, on-screen D-pad, and optional Supabase global leaderboard.
- **Smart Autocomplete & History**: `Tab` completion for commands, project IDs, files, and themes, plus `↑` / `↓` arrow-key command history.
- **Easter Eggs**: Matrix falling-code overlay (`matrix`), `sudo` unlock, and read-only filesystem prank (`rm -rf /`).
- **Built-in Resume PDF**: One-click access to the 1-page ATS-friendly resume with clickable GitHub, LinkedIn, and Codeforces links (`/resume.pdf`).
- **Fully Responsive**: Scales cleanly across desktop, tablet, and mobile screens.

---

## Available Commands

| Command | Description |
| --- | --- |
| `/help` or `help` | Show all available commands |
| `whoami` / `about` | Bio, clickable links (GitHub, LinkedIn, Codeforces), email & interests |
| `projects` / `project` | List all shipped and in-development projects |
| `cd <project-id>` | Open detailed view for a project (e.g. `cd quantmine`, `cd click`) |
| `skills` | Animated ASCII skill proficiency bars |
| `experience` | WorldQuant BRAIN & Open Source experience |
| `education` | Academic background & certifications |
| `achievements` | Global Rank #10, Open Source PRs, VajraX Semi-Finalist, ICPC & hackathons |
| `ls` / `tree` | Browse the virtual directory structure |
| `cat <file>` / `nano <file>` | Read `about.txt`, `skills.txt`, `education.txt`, `experience.txt`, `achievements.txt` |
| `theme [name]` | Open clickable theme picker or switch directly (`default`, `dracula`, `hacker`, `cyberpunk`, `nord`, `amber`, `light`) |
| `neofetch` | Display MacBook Pro (M5 Pro) system info & custom `Mine` ASCII box |
| `contact` | Interactive CLI contact flow (Formspree or direct email fallback) |
| `play snake` / `play tictactoe` | Play interactive mini-games inside the terminal |
| `ping <host>` / `time` / `history` | Classic shell utilities |
| `matrix` / `sudo` / `clear` | Toggle Matrix rain, Easter egg, or reset terminal |

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite (SWC)
- **Styling**: Tailwind CSS, CSS Custom Properties (7 themes), JetBrains Mono
- **Icons**: Lucide React
- **Optional Integrations**: Formspree (CLI contact form), Supabase (Snake global leaderboard)

---

## Quick Start (Local Development)

```bash
git clone https://github.com/raghav-sharma-ai/Portfolio-Mine.git
cd Portfolio-Mine
npm install
npm run dev
```

Open `http://localhost:8080/` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Environment Variables (Optional)

Create a `.env` file in the project root (see `temp.env` for reference):

```env
# Optional: Formspree ID for the `contact` command (falls back to mailto: if unset)
VITE_FORMSPREE_ID=

# Optional: Enable global Snake leaderboard via Supabase
VITE_SHOW_LEADERBOARD=false
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

---

## Deployment

Live on **Vercel**: [https://raghavsharma-nine.vercel.app](https://raghavsharma-nine.vercel.app)

To deploy your own fork on **Vercel** or **Netlify**:
1. Import `raghav-sharma-ai/Portfolio-Mine`.
2. Set:
   - **Build command**: `npm run build`
   - **Output / Publish directory**: `dist`
3. *(Optional)* Add `VITE_FORMSPREE_ID` under **Environment Variables**.
4. Deploy.

---

## Customization

All personal details, projects, skills, education, experience, and achievements are centralized in:

- `src/components/terminal/terminalData.ts`

---

## Credits & Attribution

- Built on top of the open-source [terminal-portfolio](https://github.com/sathishk-dev/terminal-portfolio) template by Sathishkumar S (`sathishk-dev`).
- Customized and extended for **Raghav Sharma** (`raghav-sharma-ai`).
