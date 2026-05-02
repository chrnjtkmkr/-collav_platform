Here's your updated, complete Figma prompt:

---

**Collav – Creator & Brand Matchmaking Platform | Full Figma UI Prompt**

Design a sharp, professional, modern web app for **Collav** — a platform connecting small influencers with small brands for promotional collaborations. Color palette: **Navy Blue (#0A1F44)** and **Beige (#F5E6C8)**. Use **Poppins** or **Inter** as the primary font. The UI should feel premium, minimal, and trustworthy — think LinkedIn meets a creative agency.

---

**Page 1 – Welcome / Landing Screen**
- Full-screen hero with the **Collav logo** centered (bold wordmark, navy on beige or white on navy)
- Tagline: *"Where Creators Meet Brands"* — elegant, medium weight
- Animated background: slow-moving navy gradient with subtle floating beige geometric shapes (circles, rings) — soft and professional, not distracting
- Staggered fade-in animation: logo first → tagline → button (100ms delay between each)
- Large CTA button: **"Get Started"** — beige background, navy text, rounded corners, ripple effect on click
- Below the button, a smaller text link: *"Already have an account? Log In"*

---

**Page 2 – Role Selection Screen**
- Clean white or soft beige background
- Header: **"Join Collav As..."** — bold, navy
- Two large interactive role cards centered on the screen:
  - **Card 1 – Creator** — camera/person icon, label *"I'm a Creator"*, description: *"Find brand deals & grow your influence"*
  - **Card 2 – Brand** — storefront/briefcase icon, label *"I'm a Brand"*, description: *"Discover creators who match your vision"*
- Cards styled with a subtle border, soft shadow, beige accent on hover
- On hover: card lifts with scale(1.03) + shadow intensifies (smooth 200ms transition)
- On click: card border highlights in navy, then page slides to the login form
- Slide-up entrance animation for both cards on page load

---

**Page 3 – Login / Sign Up Screen (Shared, role-aware)**
- Top of screen shows the selected role as a small pill badge: **"Signing in as Creator"** or **"Signing in as Brand"** — navy pill, beige text
- Toggle between **Log In** and **Sign Up** using an animated underline tab switcher

**Log In Form:**
- Email field
- Password field with show/hide toggle
- **"Forgot Password?"** link — right aligned, small
- **"Log In"** button — full width, navy, beige text, rounded
- Divider: *"or continue with"*
- Google SSO button — outlined, with Google icon

**Sign Up Form:**
- Full Name field
- Email field
- Password field
- Confirm Password field
- For Creators only: **Niche/Category** dropdown (Lifestyle, Tech, Fashion, Food, etc.)
- For Brands only: **Industry** dropdown + **Company Name** field
- **"Create Account"** button — full width, navy
- All fields animate in with a smooth fade-slide-up on form load
- Input fields highlight with a navy underline/border on focus (smooth transition)
- Error states: red border + shake micro-animation
- Success state: green checkmark icon fades in beside field

---

**Page 4A – Creator Dashboard**
- Top navbar: Collav logo (left) | Navigation links: *Projects, My Portfolio, Messages, Notifications* | Profile avatar (right) with dropdown
- Hero greeting: *"Good morning, [Name] 👋"* — navy, bold
- Section: **"Available Projects"**
  - Horizontal filter bar: All / Lifestyle / Tech / Fashion / Food — animated navy underline on active tab
  - Grid of project cards (2 columns on mobile, 3 on desktop), each with:
    - Brand logo placeholder (circular)
    - Project title
    - Budget badge (beige pill)
    - Category tag
    - Brief description (2 lines, truncated)
    - **"Apply Now"** button — navy, rounded
  - Cards animate in with staggered fade + slide-up (50ms between each)
  - On hover: card lifts slightly, button brightens

---

**Page 4A-Sub – Creator Portfolio Page**
- Accessible from the navbar **"My Portfolio"** link
- Clean, editorial layout — think personal creative agency page
- **Profile section** at top:
  - Large circular avatar
  - Name, niche tags (pill badges in beige)
  - Short bio (editable inline)
  - Social media links (Instagram, YouTube, TikTok icons)
  - Follower count + Engagement rate stats in navy stat boxes
- **Portfolio Grid** below:
  - Masonry or uniform grid of past work/campaign cards
  - Each card: thumbnail image placeholder + campaign name + brand collab tag
  - **"Add New Work"** button — dashed border card, beige, with a + icon — scales up on hover
  - Cards animate in on scroll with fade-up effect
- **Testimonials section**: horizontal scrollable cards with brand reviews
- **"Edit Portfolio"** button — fixed bottom right, navy, circular FAB button with pencil icon, subtle bounce animation on load

---

**Page 4B – Brand Dashboard**
- Top navbar: Collav logo (left) | Navigation: *Discover, My Campaigns, Messages, Notifications* | Profile avatar (right)
- Hero greeting: *"Welcome back, [Brand Name]"*
- Section: **"Discover Creators"**
  - Search bar at top — expands smoothly on focus with a navy border glow
  - Filter chips: Niche / Follower Range / Engagement Rate / Location
  - Scrollable grid of creator profile cards, each showing:
    - Circular avatar
    - Name + niche tag
    - Follower count badge (beige)
    - Engagement rate
    - **"View Profile"** button — navy
  - Cards animate in with staggered scale-fade on load
  - On hover: avatar ring glows navy, card lifts

---

**General Design System:**
- **Primary:** Navy Blue `#0A1F44`
- **Accent:** Beige `#F5E6C8`
- **Background:** Off-white `#FAFAF8`
- **Text:** Dark navy for headings `#0A1F44`, Medium grey for body `#4A4A68`
- **Error:** `#E53E3E` | **Success:** `#38A169`
- **Border radius:** 12px for cards, 8px for inputs, 24px for buttons
- **Shadows:** Soft, layered — `0 4px 20px rgba(10,31,68,0.08)`
- **Spacing system:** 8px base grid
- **Transitions:** All interactive elements 200–300ms ease-in-out
- All screens at **1440px desktop** + **390px mobile** frames
- Use **Figma Auto Layout** on all components
- Build a **component library** with: Button (primary/secondary/ghost), Input Field, Card (Project/Creator/Portfolio), Navbar, Badge/Pill, Avatar, Tab Switcher

---

Want me to now **build this as actual working code** (HTML/CSS/JS or React)?