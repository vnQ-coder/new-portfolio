<!-- d0c33010-bf03-4cbd-907f-24435bd62a0a 86e78907-ca7c-4e0f-967f-ea42d0debac3 -->
# Build Premium Next.js 16 Portfolio App

## Phase 1: Dependencies & Configuration

**Install required packages:**

- shadcn/ui CLI and core components (card, button, badge, tabs, separator, avatar, tooltip)
- Framer Motion for animations
- Lucide React for icons
- React Hook Form for contact form
- next-themes for dark/light mode
- class-variance-authority, clsx, tailwind-merge for styling utilities

**Configure shadcn/ui:**

- Initialize shadcn with `npx shadcn@latest init` (dark mode, CSS variables, Tailwind v4 compatible)
- Install needed components: card, button, badge, tabs, separator, avatar, tooltip

**Update configuration files:**

- `tailwind.config.ts`: Add custom colors (teal + violet gradient), Inter font, animations
- `src/app/globals.css`: Add CSS variables for dark/light themes, custom animations
- `src/app/layout.tsx`: Add theme provider, Inter font from next/font/google, SEO meta tags

## Phase 2: Core Layout & Theme System

**Create `components/ui/` folder** (shadcn components will go here)

**Build `components/ThemeToggle.tsx`:**

- Sun/Moon icon toggle using next-themes
- Smooth transition animation

**Build `components/Navbar.tsx`:**

- Fixed/sticky navigation with blur background
- Smooth scroll to sections
- Theme toggle integration
- Mobile responsive hamburger menu

**Build `components/Footer.tsx`:**

- Simple centered footer with copyright
- Social links with icons

## Phase 3: Data Layer

**Create `lib/data.ts`:**

- Personal info object with your actual name, title, bio
- Skills array grouped by category (Frontend: React, Next.js, TypeScript; Backend: Node.js, NestJS, Express; Cloud: AWS, Docker, EKS, Terraform; Database: MongoDB, PostgreSQL, Redis)
- Projects array with placeholder content (4-6 projects with name, description, tech stack, github/demo URLs, placeholder image paths)
- Experience timeline data (2-3 positions with company, duration, role, description)
- Pricing tiers for SaaS showcase (Free, Pro, Enterprise with features list)

## Phase 4: Hero Section

**Build `components/Hero.tsx`:**

- Animated gradient background using Framer Motion or CSS
- Main title: "SaaS & Cloud Fullstack Developer"
- Subtitle with typewriter effect or fade-in
- Two CTA buttons: "View Projects" (scroll to projects) and "Contact Me" (scroll to contact)
- Floating tech badges (React, Next.js, AWS, Stripe) with subtle animation
- Parallax scroll effect on background
- Fully responsive

## Phase 5: About Section

**Build `components/About.tsx`:**

- Container with fade-in animation
- Personal intro paragraph
- 3 highlight cards with icons:
  - 💻 Fullstack Developer (MERN, NestJS)
  - ☁️ Cloud Engineer (AWS, Docker, EKS, Terraform)
  - 💰 SaaS Builder (Stripe, Subscriptions, Multi-Tenant)
- Cards with hover effects and shadcn Card component

## Phase 6: Skills Section

**Build `components/Skills.tsx`:**

- Grid layout of tech icons with tooltips
- Grouped by categories (Frontend, Backend, Cloud, CI/CD, Databases)
- Use Lucide icons for each technology
- Staggered fade-in animation using Framer Motion
- Tooltip on hover showing tech name

## Phase 7: Projects Section

**Build `components/Projects.tsx`:**

- Grid of 4-6 project cards using shadcn Card
- Each card includes:
  - Placeholder gradient/colored div for screenshot
  - Project title and description
  - Tech stack badges
  - Two buttons: GitHub and Live Demo
- Hover scale animation with Framer Motion
- Fade-up on scroll animation

## Phase 8: Experience Timeline

**Build `components/Experience.tsx`:**

- Vertical timeline component
- Each entry: company name, duration, role, description
- Connected dots and lines visual
- Slide-in animation from left/right alternating

## Phase 9: SaaS Showcase

**Build `components/SaaSShowcase.tsx`:**

- 3 pricing tier cards (Free, Pro, Enterprise)
- Stripe-style design with shadcn Card + Button
- Feature lists with checkmarks
- "Popular" badge on Pro tier
- Hover lift effect
- Static demo only (no actual Stripe integration)

## Phase 10: Contact Section

**Build `components/Contact.tsx`:**

- Contact form using React Hook Form
- Fields: name, email, message
- Submit button with loading state
- Form posts to API route `/api/contact`
- Social links (GitHub, LinkedIn, Twitter) with icons
- Animated "Let's Build Together" heading
- Success/error message display

**Create `app/api/contact/route.ts`:**

- POST handler that receives form data
- Console logs submission (or saves to file/database if desired)
- Returns success JSON response
- Basic validation

## Phase 11: Main Page Integration

**Update `src/app/page.tsx`:**

- Import all section components
- Stack sections vertically with proper spacing
- Add section IDs for smooth scroll navigation
- Wrap each section in Framer Motion viewport animations

## Phase 12: Polish & Optimization

**SEO Enhancements:**

- Add comprehensive metadata in `layout.tsx`
- OpenGraph tags for social sharing
- Favicon and apple-touch-icon

**Animations:**

- Ensure all sections have scroll-triggered fade-in animations
- Add subtle parallax to hero background
- Smooth transitions between theme modes
- Hover effects on all interactive elements

**Responsive Design:**

- Test and adjust layouts for mobile, tablet, desktop
- Ensure navbar collapses properly on mobile
- Stack grid layouts appropriately

**Final touches:**

- Add loading states where needed
- Ensure smooth scrolling behavior
- Test dark/light mode across all components
- Verify all links and navigation work

## Key Implementation Details

**Framer Motion animations pattern:**

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
```

**Color scheme:**

- Primary gradient: teal (#14b8a6) to violet (#8b5cf6)
- Dark mode bg: slate-950
- Light mode bg: white
- Use CSS variables for consistency

**Components to install from shadcn:**

```bash
npx shadcn@latest add card button badge tabs separator avatar tooltip
```

The result will be a production-ready, premium portfolio with smooth animations, elegant design, and full dark/light mode support.

### To-dos

- [ ] Install all dependencies (shadcn, framer-motion, lucide-react, react-hook-form, next-themes) and initialize shadcn/ui
- [ ] Configure tailwind.config.ts, globals.css with theme variables, fonts, and animations
- [ ] Update layout.tsx with theme provider, fonts, SEO metadata, and create ThemeToggle component
- [ ] Build Navbar and Footer components with responsive design and smooth scroll
- [ ] Create lib/data.ts with all content (skills, projects, experience, pricing tiers)
- [ ] Build Hero component with animated gradient, floating badges, and parallax effect
- [ ] Build About and Skills components with highlight cards and tech stack grid
- [ ] Build Projects and Experience components with cards and timeline
- [ ] Build SaaSShowcase and Contact components with pricing tiers and form + API route
- [ ] Update main page.tsx to integrate all sections with animations and smooth scroll
- [ ] Add final polish: SEO optimization, responsive testing, animation refinements, and theme consistency