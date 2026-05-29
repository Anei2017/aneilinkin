# LinkedAI Landing Page - Quick Start Guide

## 
### Prerequisites
- Node.js (v18 or higher)
- pnpm package manager

### Installation & Running

1. **Install Dependencies** (if not already installed)
   ```bash
   cd /Users/patrickanei/Projects/aneilinkin
   pnpm install
   ```

2. **Run Development Server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

3. **Build for Production**
   ```bash
   pnpm build
   pnpm start
   ```

---

## 
```
app/
 components/              # All landing page components
 Navbar.tsx          # Navigation bar (sticky)   
 Hero.tsx            # Hero section with CTA   
 Features.tsx        # 6 feature cards   
 HowItWorks.tsx      # 4-step process   
 Testimonials.tsx    # Testimonials + stats   
 Pricing.tsx         # 3-tier pricing   
 CTA.tsx             # Call-to-action   
 Footer.tsx          # Footer with links   
 page.tsx                # Main page (imports components)
 layout.tsx              # Root layout with metadata
 globals.css             # Global styles + animations
```

---

## 
### 1. Change Brand Name
- **File**: `app/components/Navbar.tsx`
- **Find**: `<span className="font-bold text-lg">LinkedAI</span>`
- **Replace**: Your brand name

### 2. Update Hero Headline
- **File**: `app/components/Hero.tsx`
- **Find**: `Automate Your LinkedIn Presence`
- **Replace**: Your headline

### 3. Modify Features
- **File**: `app/components/Features.tsx`
- **Edit**: `features` array at the top of the component
```tsx
const features = [
  {
    title: 'Your Feature Title',    icon: '
    description: 'Your feature description',
  },
  // ... more features
];
```

### 4. Update Testimonials
- **File**: `app/components/Testimonials.tsx`
- **Edit**: `testimonials` array
```tsx
const testimonials = [
  {
    name: 'Your Name',
    title: 'Your Title',
    company: 'Your Company',
    image: '', // Change emoji
    quote: 'Your testimonial quote',
    rating: 5,
  },
  // ... more testimonials
];
```

### 5. Modify Pricing
- **File**: `app/components/Pricing.tsx`
- **Edit**: `plans` array
```tsx
const plans = [
  {
    name: 'Your Plan Name',
    price: '$99',
    period: '/month',
    description: 'Your plan description',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    cta: 'Your CTA Text',
    popular: false,
  },
  // ... more plans
];
```

### 6. Change Colors
- **File**: `app/globals.css`
- **Find**: `linear-gradient(135deg, #0066ff 0%, #00d4ff 100%)`
- **Replace**: Your color gradient

### 7. Update Footer Links
- **File**: `app/components/Footer.tsx`
- **Find**: All `href="#"` links
- **Replace**: Your actual URLs

---

## 
### Navigation Links
All nav links in `Navbar.tsx` use hash anchors:
```tsx
<a href="#features">Features</a>
<a href="#how-it-works">How It Works</a>
<a href="#testimonials">Testimonials</a>
<a href="#pricing">Pricing</a>
```

The corresponding section IDs:
```tsx
<section id="features">
<section id="how-it-works">
<section id="testimonials">
<section id="pricing">
```

---

## 
### Navbar
- Sticky navigation bar
- Mobile hamburger menu
- Logo and brand name
- Navigation links
- CTA button

### Hero
- Large headline
- Subheading
- Animated gradient background
- Two CTA buttons
- Mock dashboard area

### Features
- 6 feature cards in grid
- Emoji icons
- Hover animations
- Feature descriptions

### How It Works
- 4-step process
- Step numbers and titles
- Visual connectors
- 3 benefit cards

### Testimonials
- 3 testimonial cards
- Star ratings
- User avatars
- Statistics row

### Pricing
- 3 pricing tiers
- "Most Popular" badge
- Feature lists
- FAQ section

### CTA
- Gradient background
- Headline and description
- Two CTA buttons

### Footer
- Brand section
- Link columns (Product, Company, Legal)
- Social media icons
- Copyright info

---

## 
### Add New Sections
1. Create new component in `app/components/`
2. Import in `app/page.tsx`
3. Add to component tree

### Change Fonts
Edit `app/layout.tsx`:
```tsx
const yourFont = YourFont({
  variable: "--font-your-font",
  subsets: ["latin"],
});
```

### Add Dark Mode Toggle
Add state to Navbar and update `html` element's class

### Integrate Analytics
Add tracking in component event handlers

---

## 
### Mobile (375px)
```bash
# In DevTools, set viewport to iPhone SE
```

### Tablet (768px)
```bash
# In DevTools, set viewport to iPad
```

### Desktop (1440px)
```bash
# Default browser view
```

---

##  Deployment Checklist

- [ ] Update all placeholder content
- [ ] Replace placeholder links with real URLs
- [ ] Update metadata in `layout.tsx`
- [ ] Test on mobile, tablet, desktop
- [ ] Test navigation links and scrolling
- [ ] Test buttons (update href/onClick)
- [ ] Update social media links in Footer
- [ ] Add favicon in `app/favicon.ico`
- [ ] Test dark mode (if using)
- [ ] Run ESLint: `pnpm lint`
- [ ] Build: `pnpm build`

---

## 
### Vercel (Recommended)
```bash
# Connect your GitHub repo and deploy
# Auto-deploys on push to main
```

### Other Platforms
- Netlify
- GitHub Pages
- AWS Amplify
- DigitalOcean

---

## 
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

---

## 
### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
pnpm install
pnpm build
```

### Port Already in Use
```bash
# Use different port
pnpm dev -- -p 3001
```

### CSS Not Applied
- Clear browser cache
- Restart dev server
- Check Tailwind config

---

## 
1. **Mobile Menu**: Click hamburger icon to open/close
2. **Smooth Scrolling**: Navigation links scroll smoothly to sections
3. **Responsive Images**: Use next/image for optimized images
4. **Dark Mode**: Works automatically based on OS preference
5. **Animations**: Hover over cards to see animations

---

## 
Your LinkedAI landing page is ready to customize and deploy. Happy coding!

For questions or issues, refer to the full documentation in `LANDING_PAGE_GUIDE.md`
