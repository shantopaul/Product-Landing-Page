# FlowPilot SaaS Landing Page

[![CI](https://github.com/shantopaul/Product-Landing-Page/actions/workflows/ci.yml/badge.svg)](https://github.com/shantopaul/Product-Landing-Page/actions/workflows/ci.yml)

FlowPilot is a modern SaaS product landing page for a fictional productivity and team collaboration platform. It was built from a freelance-style client brief and is designed to be portfolio-ready, responsive, accessible, and easy to customize for another SaaS brand.

## Live Demo

The project is ready for Vercel deployment from this repository.

- Repository: [https://github.com/shantopaul/Product-Landing-Page](https://github.com/shantopaul/Product-Landing-Page)
- Live demo: add the Vercel production URL after deployment

## Features

- Sticky responsive navigation with mobile menu
- Animated hero section with primary and secondary CTAs
- Custom SaaS dashboard/product mockup
- Six feature cards with professional icons
- Animated statistics section
- Three-step "How It Works" workflow
- Responsive comparison table with highlighted FlowPilot column
- Three pricing plans with a featured Pro plan
- Customer testimonial cards
- Email signup form with client-side validation
- FAQ accordion
- Final conversion CTA
- Footer with grouped links and social actions
- Fully responsive layout for desktop, tablet, and mobile

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- ESLint

## Project Structure

```text
src/
  components/
    Container.jsx
    SectionHeader.jsx
    Navbar.jsx
    Hero.jsx
    ProductMockup.jsx
    Features.jsx
    CounterSection.jsx
    HowItWorks.jsx
    ComparisonTable.jsx
    Pricing.jsx
    Testimonials.jsx
    SignupForm.jsx
    FAQ.jsx
    CTA.jsx
    Footer.jsx
  data/
    navLinks.js
    features.js
    stats.js
    steps.js
    comparison.js
    pricing.js
    testimonials.js
    faqs.js
    footerLinks.js
  hooks/
    useCounter.js
  utils/
    validation.js
  App.jsx
  main.jsx
  index.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Deployment

Recommended deployment target: Vercel.

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Keep the default Vite settings.
4. Build command: `npm run build`
5. Output directory: `dist`

## Screenshots

Add final screenshots after the Vercel deployment or local browser QA pass.

Suggested screenshots:

- Desktop hero and product mockup
- Mobile navigation and hero
- Pricing section
- FAQ and signup form

## Quality Checklist

- `npm run lint`
- `npm run build`
- GitHub Actions CI validates lint and build on pushed branches and pull requests
- New project commits are signed with the configured GitHub SSH signing key
- Desktop responsive review
- Tablet responsive review
- Mobile responsive review
- Signup form validation review
- FAQ accordion review
- Navbar smooth-scroll review

## Contribution Guide

This project is intentionally simple and component-based. Keep future changes focused:

- Store repeated content in `src/data`.
- Keep reusable UI wrappers in `src/components`.
- Avoid committing `node_modules`, `dist`, environment files, or local client documents.
- Run lint and build before opening a pull request or merging a feature branch.

## Contact

Developer: Shanto Paul  
GitHub: [shantopaul](https://github.com/shantopaul)
