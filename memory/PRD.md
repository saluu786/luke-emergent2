# Carpet & Lino Fitted by A.Moffat — Marketing Site PRD

## Original Problem Statement
"i want to build a website that if mobile friendly for my flooring business"

## Business
- Name: Carpet & Lino Fitted by A.Moffat
- Coverage: County Durham & surrounding North East (Durham, Chester-le-Street, Consett, Stanley, Bishop Auckland, Newton Aycliffe, Spennymoor, Seaham, Peterlee, Hartlepool, Darlington, Barnard Castle, Crook, Shildon, Ferryhill)
- Phone/WhatsApp: 07956 115049
- Email: adammoffat1605@icloud.com
- Facebook: provided
- Google reviews: provided

## Personas
- Homeowner needing flooring (carpets/LVT/vinyl)
- Landlord/letting agent for rental turnarounds
- Commercial premises / property developer / school / care home

## Core Requirements (static)
- Mobile-first responsive marketing site
- Brand identity: navy + red + white (from user's existing logo & marketing)
- Quick contact: Call, WhatsApp, Email, Facebook, Google
- Free quote contact form
- Service showcase, areas covered, about, why us, testimonials

## Implemented (2026-12)
- Backend: FastAPI `/api/quote` (POST + GET) saving to MongoDB `quote_requests`; `/api/health`
- Frontend: single-page React app with Navbar, Hero, WhyChooseUs, Services, About, Testimonials, Coverage, QuoteForm, Footer, Sticky mobile bottom action bar
- Brand fonts: Archivo Black (display) + Caveat (script) + DM Sans (body)
- Tailwind theme tokens for brand colors (moffat-navy, moffat-red, moffat-cream, moffat-whatsapp)
- Logo + QR code + branded posters from user assets used throughout
- Toast notifications via sonner
- 14 branded service cards, 12-review auto-scroll carousel, interactive Leaflet map (30mi radius), WhatsApp pill buttons (wa.me/447956115049), mailto contact form, footer with social icons + LUKO AI credit
- Full SEO: meta/OG/Twitter cards, JSON-LD (LocalBusiness + BreadcrumbList + WebSite), sitemap.xml, robots.txt, llms.txt, noscript fallback
- Heavy animation layer: scroll-triggered Reveal on every section, word-by-word hero headline, staggered cards/pills/towns, CountUp stat strip, pulsing WhatsApp FAB, sheen on CTAs, animated dot-grid navy backgrounds, star pulse, hover wiggle, slide-up mobile bar — all respect prefers-reduced-motion
- Mobile 16px horizontal overflow fixed (overflow-x: clip on html/body + hero)
- Reveal/CountUp setState guarded against Maximum-update-depth loops

## Backlog / Next
- P1: Email forwarding of new quotes to adammoffat1605@icloud.com (Resend needs API key via secrets card — currently mailto fallback)
- P1: Photo gallery of past jobs (when user provides images)
- P2: Embedded Google reviews widget
- P2: Blog/tips section
- P2: Rough quote calculator (per sq m by flooring type)
- P2: Admin panel to view submitted quotes
- P1: Redeploy to push animation + SEO updates live (preview-only currently)

## Backlog / Next
- P1: Email forwarding of new quotes to adammoffat1605@icloud.com (e.g., Resend/SendGrid integration)
- P1: Photo gallery of past jobs (when user provides images)
- P2: Embedded Google reviews widget
- P2: Blog/tips section
- P2: Rough quote calculator (per sq m by flooring type)
- P2: Admin panel to view submitted quotes
