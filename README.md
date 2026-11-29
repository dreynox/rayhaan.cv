# rayhaan.cv 🌐

> Modern, animated personal portfolio & digital CV for **Rayhaan Shaikh** — Computer Science Engineering student, Full Stack Developer, and Open Source Contributor.

[![Live Profile](https://img.shields.io/badge/Domain-rayhaan.cv-00d2ff?style=for-the-badge&logo=google-chrome&logoColor=white)](https://rayhaan.cv)
[![GitHub dreynox](https://img.shields.io/badge/GitHub-dreynox-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dreynox)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Rayhaan_Shaikh-0077b5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/rayhaan-shaikh-a25b67378)

---

## 🚀 Features & Cool Animations

- **Interactive Constellation Canvas**: Dynamic particle physics network responding to cursor coordinates with smooth node attractions.
- **Hero & Dynamic Typewriter**: Cycling through roles: Full Stack Developer, GSSoC '26 Contributor (20+ PRs), Google Arcade Champion (95 Pts).
- **3D Card Hover Effects & Glows**: Glassmorphic cards with radial neon gradients and responsive tilt.
- **Projects Showcase**: Interactive filtering by *Full Stack*, *Healthcare & AI*, *Data & ML*, featuring SkillSprint (31+ stars), MediKiosk (SIH '26), GlucoMitra, and UAQI.
- **GSSoC '26 Deep-Dive**: Direct breakdown of merged PRs across DoubtDesk, Pathfinder-AI, Rezumix, and 100 Days 100 Web Projects.
- **Interactive Developer Terminal (`rayhaan.cv CLI`)**: Real retro-futuristic in-browser terminal with commands (`help`, `bio`, `education`, `skills`, `projects`, `contact`, `hire` with confetti!).
- **Printable Curriculum Vitae Modal**: Accurate digital version of Rayhaan's resume with one-click print/PDF export styling.
- **Live Local Time Widget**: Real-time IST clock for Pune, Maharashtra, India.
- **Domain Link Guide Modal**: In-app step-by-step DNS configuration guide for connecting `rayhaan.cv`.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG Brand Icons
- **Effects**: HTML5 Canvas Particle Engine + [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Typography**: Inter & JetBrains Mono

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 🌍 How to Connect `rayhaan.cv` Domain

### Option 1: Vercel (Recommended — Free & 2 Minutes)

1. Create a GitHub repository (e.g. `dreynox/rayhaan.cv`) and push this code:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for rayhaan.cv"
   git branch -M main
   git remote add origin https://github.com/dreynox/rayhaan.cv.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"** → select `rayhaan.cv`.
3. Set Framework Preset to **Vite** and click **Deploy**.
4. In Vercel Project Settings → **Domains**, add `rayhaan.cv`.
5. Open your domain registrar (where you bought `rayhaan.cv`) → **DNS Settings** and add:
   - **Type**: `A` | **Name/Host**: `@` | **Value**: `76.76.21.21`
   - **Type**: `CNAME` | **Name/Host**: `www` | **Value**: `cname.vercel-dns.com`
6. Wait 5–15 minutes for DNS propagation. Vercel automatically creates a free SSL/HTTPS certificate!

### Option 2: Cloudflare Pages

1. In Cloudflare Dashboard, go to **Workers & Pages** → **Create application** → **Pages**.
2. Connect your GitHub repository `rayhaan.cv`.
3. Build command: `npm run build`, Output directory: `dist`.
4. Go to **Custom domains** and add `rayhaan.cv`.

---

## 📬 Contact

- **Email**: [rayhaan.atwork@gmail.com](mailto:rayhaan.atwork@gmail.com)
- **Phone**: +91 9923359395
- **Location**: Pune, Maharashtra, India
- **GitHub**: [github.com/dreynox](https://github.com/dreynox)
- **LinkedIn**: [linkedin.com/in/rayhaan-shaikh-a25b67378](https://www.linkedin.com/in/rayhaan-shaikh-a25b67378)
