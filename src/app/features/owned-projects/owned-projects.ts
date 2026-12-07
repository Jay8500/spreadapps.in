import { Component, HostListener } from '@angular/core';

interface Project {
  name: string;
  status: string;
  description: string;
  path: string;
  codeUrl: string;
  /** Link text (default "Code") */
  linkLabel?: string;
  barStyle: string;
  screenshotFolder?: string;
  screenshotCount?: number;
  /** Extra button, e.g. Book a demo on WhatsApp */
  extra?: { label: string; href: string };
  /** Not shown on the site (kept for later) */
  hidden?: boolean;
}

@Component({
  selector: 'app-owned-projects',
  standalone: true,
  imports: [],
  templateUrl: './owned-projects.html',
  styleUrl: './owned-projects.css',
})
export class OwnedProjects {
  private readonly all: Project[] = [
    {
      name: 'Circles',
      status: 'Web app live · Android test app',
      description: 'Jira-style tracker for small teams, and the help desk where every Spread Apps app sends its user requests.',
      path: 'circles.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/circles',
      barStyle: 'linear-gradient(90deg,#7C6FF5,#F0A8DC,#F2896B,#22B8A0)',
      extra: { label: 'Android test app (APK)', href: 'https://dnljgkwekdlrmdzvazkn.supabase.co/storage/v1/object/public/circles-downloads/circles-test.apk' },
      screenshotFolder: 'circles',
      screenshotCount: 9,
    },
    {
      name: 'Hospital management system',
      status: 'Live · multi-tenant SaaS',
      description:
        'Multi-tenant SaaS serving multiple hospital clients from one codebase, via sub-domain architecture.',
      path: 'care-clinic.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/hms-admin',
      barStyle: '#0F766E',
      // Hidden while employed elsewhere — set to false (or delete this line) to show it again
      hidden: true,
      // screenshotFolder/screenshotCount pending — needs a demo tenant with fake data first
    },
    {
      name: 'Spread Apps AI-Lab',
      status: 'Live · multi-tenant lab SaaS',
      description:
        'Diagnostic lab platform — patient tokens, live sample tracking, result entry with ranges, instant PDF reports on WhatsApp and a branded portal for every lab on its own sub-domain.',
      path: 'ailab.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/ai-lab',
      barStyle: 'linear-gradient(90deg,#6366F1,#8B5CF6,#10B981)',
      extra: { label: 'Book a demo', href: 'https://wa.me/918500913198?text=Hi%2C%20I%20would%20like%20a%20demo%20of%20Spread%20Apps%20AI-Lab%20for%20my%20lab.' },
      screenshotFolder: 'ai-lab',
      screenshotCount: 5,
    },
    {
      name: 'Spread Apps Khata',
      status: 'Live · khata book for small shops',
      description:
        'Digital khata for small shops — customer credit, stock with low-stock reminders, vendor purchases read from a bill photo by AI, and an online store page for orders. Phone login, installable PWA.',
      path: 'khata.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/khatabook',
      barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#F43F5E)',
      extra: { label: 'Get login code', href: 'https://wa.me/918500913198?text=Hi%2C%20I%20would%20like%20to%20try%20Spread%20Apps%20Khata.%20Please%20send%20my%20login%20code.' },
    },
    {
      name: 'Spread Apps Tools',
      status: 'Live · free tools for India',
      description:
        '75+ free tools for Telangana & AP — exam photo resizer, money calculators, PDF tools, metro fare, fuel prices with daily auto-update, holidays, recharge & OTT prices. Installable, works offline, files never leave the phone.',
      path: 'tools.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/online-tools',
      barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#5EEAD4)',
      screenshotFolder: 'spreadapps-tools',
      screenshotCount: 8,
    },
    {
      name: 'Spread Engine',
      status: 'Live on npm · developer tool',
      description:
        'Your next Angular app, ready in 10 minutes — one command sets up Tailwind, Supabase login & database, Resend emails, PWA and Netlify deploy. Run npm create spread-app and answer a few simple questions. Free and open source; Pro kits for payments, admin and multi-tenant are planned. Made with ❤️ for India.',
      path: 'engine.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/spread-engine',
      barStyle: 'linear-gradient(90deg,#0D9488,#5EEAD4,#F43F5E)',
    },
    {
      name: 'Spread Pulse',
      status: 'Live on npm · developer tool',
      description:
        'A zero-dependency npm package for Node.js APIs. One line of code shows code vs database time for every request, catches event-loop blocking, memory leaks and security mistakes, and explains each problem in simple English with a code fix. Runs fully on your own server.',
      path: 'pulse.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/pulse',
      barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#F43F5E)',
      screenshotFolder: 'node-pulse',
      screenshotCount: 2,
    },
    {
      name: 'Pay Guard',
      status: 'Live on npm · developer tool',
      description:
        'A zero-dependency npm package for payment webhooks from Razorpay, Cashfree, PhonePe and Stripe. It checks every signature, blocks duplicate payments so no customer is credited twice, times your handler and explains each failure in simple English — with a dashboard to see and replay events. Runs on your own server; no payment data leaves it.',
      path: 'pay.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/pay-guard',
      barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#0F172A)',
      screenshotFolder: 'pay-guard',
      screenshotCount: 2,
    },
    {
      name: 'Spread Studio',
      status: 'Free web app · for everyone',
      description:
        'Make YouTube Shorts and Reels from videos and photos, record your screen, and turn plain screenshots into pretty pictures with arrows, boxes and blur. Everything runs inside the browser — nothing is uploaded — and it works offline as an installable app.',
      path: 'studio.spreadapps.in',
      codeUrl: 'https://github.com/Jay8500/spread-studio',
      barStyle: 'linear-gradient(90deg,#0D9488,#2DD4BF,#F43F5E)',
      screenshotFolder: 'spread-studio',
      screenshotCount: 2,
    },
  ];

  protected readonly projects = this.all.filter((p) => !p.hidden);

  // Lightbox state: the active gallery + which image within it is open.
  lightboxImages: string[] = [];
  lightboxIndex = 0;

  get lightboxSrc(): string | null {
    return this.lightboxImages[this.lightboxIndex] ?? null;
  }

  screenshots(p: Project): string[] {
    if (!p.screenshotFolder || !p.screenshotCount) return [];
    return Array.from(
      { length: p.screenshotCount },
      (_, i) => `${p.screenshotFolder}/${i + 1}.jpg`,
    );
  }

  openLightbox(images: string[], index: number): void {
    this.lightboxImages = images;
    this.lightboxIndex = index;
  }

  closeLightbox(): void {
    this.lightboxImages = [];
  }

  prev(event?: Event): void {
    event?.stopPropagation();
    if (!this.lightboxImages.length) return;
    this.lightboxIndex =
      (this.lightboxIndex - 1 + this.lightboxImages.length) % this.lightboxImages.length;
  }

  next(event?: Event): void {
    event?.stopPropagation();
    if (!this.lightboxImages.length) return;
    this.lightboxIndex = (this.lightboxIndex + 1) % this.lightboxImages.length;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeLightbox();
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    if (this.lightboxSrc) this.prev();
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    if (this.lightboxSrc) this.next();
  }
}
