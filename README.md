# Hardika Kubade — Personal Portfolio Website

A modern, responsive developer & UI/UX design portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

All portfolio content is centralized in a single file (`src/data/portfolioData.js`) so you can update personal details, projects, Figma designs, achievements, and certificates easily without touching component code.

---

## Table of Contents

1. [Getting Started (Local Development)](#getting-started-local-development)
2. [Building for Production](#building-for-production)
3. [Free Deployment (Netlify & Vercel)](#free-deployment-netlify--vercel)
4. [Replacing Your Photograph & Resume](#replacing-your-photograph--resume)
5. [Editing Portfolio Content (`portfolioData.js`)](#editing-portfolio-content-portfoliodatajs)
6. [Adding Projects, Screenshots & Links](#adding-projects-screenshots--links)
7. [Adding Figma UI Designs](#adding-figma-ui-designs)
8. [Adding Certificates & Achievements](#adding-certificates--achievements)
9. [Changing Accent Colors](#changing-accent-colors)

---

## Getting Started (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open the URL printed in your terminal (typically `http://localhost:5173`).

---

## Building for Production

```bash
# Create an optimized production bundle in the dist/ folder
npm run build

# Optional: preview the production build locally
npm run preview
```

---

## Free Deployment (Netlify & Vercel)

### Option 1: Deploy on Netlify (Free)
1. Push this project folder to a GitHub repository.
2. Sign in to [Netlify](https://www.netlify.com/) and click **Add new site -> Import an existing project**.
3. Select your GitHub repository.
4. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

### Option 2: Deploy on Vercel (Free)
1. Push this project folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New -> Project**.
3. Import your GitHub repository.
4. Vercel detects **Vite** automatically (`npm run build`, output directory `dist`).
5. Click **Deploy**.

---

## Replacing Your Photograph & Resume

### Profile Photograph
1. Place your new image inside `public/assets/profile/` (e.g., `public/assets/profile/my_img.webp` or `my_img.jpeg`).
2. Open `src/data/portfolioData.js` and update:
   ```js
   profileImage: '/assets/profile/my_img.jpeg',
   ```

### Resume PDF
1. Place your updated PDF inside `public/resume/` (e.g., `public/resume/Hardika_Kubade_UI_Resume.pdf`).
2. Open `src/data/portfolioData.js` and update:
   ```js
   resumePath: '/resume/Hardika_Kubade_UI_Resume.pdf',
   resumeFileName: 'Hardika_Kubade_UI_Resume.pdf',
   ```

---

## Editing Portfolio Content (`portfolioData.js`)

Open `src/data/portfolioData.js`. Every section has clear comments:
- `personalInfo`: Name, headline, rotating roles, location, email, GitHub, LinkedIn, profile image, and resume path.
- `aboutData`: About paragraphs and the 4 interest cards.
- `skillsData`: Skill categories and tags.
- `educationData`: Education timeline items (`isCurrent: true` highlights your current degree).
- `projectsData`: Technical projects.
- `figmaDesignsData`: Figma UI/UX gallery items.
- `achievementsData`: College leadership and volunteering activities.
- `certificationsData` & `workshopsData`: Certificates, workshops, and seminars.

---

## Adding Projects, Screenshots & Links

1. Put project screenshots in `public/assets/projects/<project-name>/` (for example: `public/assets/projects/safehaven/safehaven-cover.png`).
2. In `src/data/portfolioData.js`, inside `projectsData.items`, add a new object or update an existing project:

```js
{
  id: 'my-new-project',
  number: '03',
  name: 'ProjectName',
  fullTitle: 'ProjectName – Short Descriptive Title',
  category: 'Frontend Development | UI/UX',
  projectType: 'Personal Project',
  description: 'Brief summary of what the project does.',
  problemStatement: 'What problem this project solves.',
  solution: 'How your design and implementation solve it.',
  features: ['Feature 1', 'Feature 2', 'Feature 3'],
  designFocus: ['Clear hierarchy', 'Responsive layout'],
  technologies: ['React.js', 'Tailwind CSS', 'JavaScript'],
  contribution: 'What you designed and built.',
  learningOutcomes: ['Key takeaway 1', 'Key takeaway 2'],
  conceptPreviewType: 'ridecompare', // fallback concept art if screenshots is empty
  screenshots: [
    { src: '/assets/projects/safehaven/safehaven-cover.png', caption: 'Main Dashboard' },
  ],
  githubUrl: 'https://github.com/hardikakubade2004/your-repo',
  liveUrl: 'https://your-live-demo.netlify.app',
}
```

Leave `githubUrl` or `liveUrl` as `''` if not available yet — the corresponding button will stay hidden automatically.

---

## Adding Figma UI Designs

1. Export your Figma cover image into `public/assets/designs/` (e.g., `figma-design-01.png`).
2. Add or edit an entry in `figmaDesignsData.items` inside `src/data/portfolioData.js`:

```js
{
  id: 'design-05',
  title: 'Campus Event Portal Redesign',
  category: 'Web Design', // Must match one of: 'Web Design', 'Mobile UI', 'Dashboard', 'Prototypes'
  shortDescription: 'Clean landing page and event registration flow.',
  tags: ['Figma', 'Auto Layout', 'Design System'],
  coverImage: '/assets/designs/figma-design-01.png',
  conceptType: 'ridecompare-web',
  isConceptPlaceholder: false, // Set to false for your real designs!
  figmaUrl: 'https://www.figma.com/design/...',
  prototypeUrl: '',
  caseStudyNotes: 'Focused on readable typography and clear registration steps.',
}
```

---

## Adding Certificates & Achievements

### Certificates
1. Save your certificate PDF or image inside `public/assets/certificates/` (e.g., `data-analytics-certificate.pdf`).
2. Update the item in `certificationsData.items` inside `src/data/portfolioData.js`:
   ```js
   certificateFile: '/assets/certificates/data-analytics-certificate.pdf',
   certificateType: 'pdf', // use 'image' if uploading .png/.jpg/.webp
   credentialUrl: '', // optional online verification URL
   ```
   Once either field is non-empty, the **View Certificate** button appears automatically.

### Achievements
1. Optionally save event photos in `public/assets/achievements/` (e.g., `technical-fest.jpg`).
2. Set `image: '/assets/achievements/technical-fest.jpg'` or add a new item to `achievementsData.items`.

---

## Changing Accent Colors

Open `src/index.css` and edit the CSS custom properties at the top under `:root`:

```css
:root {
  --bg-primary: #080C14;
  --bg-secondary: #0B1120;
  --bg-alt: #111827;
  --bg-card: #141E2E;
  --accent-cyan: #22D3EE;
  --accent-sky: #38BDF8;
  --accent-teal: #2DD4BF;
}
```
