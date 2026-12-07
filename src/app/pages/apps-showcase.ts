import { Component } from '@angular/core';

interface App {
  name: string;
  tag: string;
  line: string;
  points: string[];
  shot?: string;
  url?: string;
  cta?: string;
  color: string;
  /** Product logo (public/brand). Apps with a logo + url also appear in the quick "jump" row at the top. */
  logo?: string;
  /** Leave out of the quick row (e.g. paused apps). */
  noDock?: boolean;
  /** Second button, e.g. Book a demo on WhatsApp */
  extra?: { label: string; href: string };
}

/**
 * Top of spreadapps.in: the apps Spread Apps has built, shown first and big. The personal portfolio follows below.
 * (The hospital SaaS stays hidden; AI-Lab is shown in Owned projects.)
 */
@Component({
  selector: 'app-apps-showcase',
  template: `
    <section id="apps" class="as">
      <div class="as-in">
        <p class="as-kick">Spread Apps™ · made in Secunderabad, Telangana</p>
        <h1>Useful apps for everyday India — free, fast and private.</h1>
        <p class="as-lead">We build web and mobile apps that solve small daily problems well: exam photos, PDFs, prices, money maths, games to play with friends, and tools for developers. Everything runs in your browser where possible, so your files never leave your phone.</p>
        <nav class="as-dock" aria-label="Open a Spread Apps product">
          @for (a of dock; track a.name) {
            <a [href]="a.url" target="_blank" rel="noopener" [style.--c]="a.color">
              <img [src]="a.logo" alt="" width="36" height="36" />
              <span><b>{{ a.name }}</b><small>{{ a.short }}</small></span>
            </a>
          }
        </nav>
        <div class="as-stats">
          @for (s of stats; track s.k) { <div><b>{{ s.v }}</b><span>{{ s.k }}</span></div> }
        </div>

        <div class="as-grid">
          @for (a of apps; track a.name) {
            <article class="as-card" [style.--c]="a.color">
              @if (a.shot) { <img [src]="a.shot" [alt]="a.name + ' screenshot'" width="180" height="380" loading="lazy" /> }
              <div class="as-body">
                <p class="as-tag">{{ a.tag }}</p>
                <h2>@if (a.logo) { <img class="as-logo" [src]="a.logo" alt="" width="28" height="28" /> }{{ a.name }}</h2>
                <p>{{ a.line }}</p>
                <ul>@for (p of a.points; track $index) { <li>{{ p }}</li> }</ul>
                <div class="as-btns">
                  @if (a.url) { <a class="as-cta" [href]="a.url" target="_blank" rel="noopener">{{ a.cta ?? 'Open' }} ↗</a> }
                  @if (a.extra) { <a class="as-cta as-cta2" [href]="a.extra.href" target="_blank" rel="noopener">{{ a.extra.label }}</a> }
                </div>
              </div>
            </article>
          }
        </div>
        <p class="as-more">Built by Jaya Krishna Lakkoju — <a href="#portfolio">see the portfolio below ↓</a></p>
      </div>
    </section>
  `,
  styles: `
    .as { padding: 40px 18px 24px; background: radial-gradient(circle at 85% 0, #CCFBF1, transparent 45%), linear-gradient(180deg, #F0FDFA, #fff 60%); }
    .as-in { max-width: 1080px; margin: 0 auto; }
    .as-kick { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #0D9488; margin-bottom: 8px; }
    h1 { font-size: clamp(28px, 5vw, 46px); max-width: 820px; margin-bottom: 12px; }
    .as-lead { max-width: 760px; font-size: 17px; color: #475569; }
    .as-dock { display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0 4px; }
    .as-dock a { display: flex; align-items: center; gap: 10px; padding: 8px 14px 8px 8px; border-radius: 16px; background: #fff; border: 1px solid #E2E8F0; text-decoration: none; color: #0F172A; box-shadow: 0 6px 18px -14px rgb(15 23 42 / .5); transition: transform .15s, border-color .15s; }
    .as-dock a:hover { transform: translateY(-2px); border-color: var(--c); }
    .as-dock img { width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0; }
    .as-dock b { display: block; font-size: 14px; line-height: 1.2; }
    .as-dock small { display: block; font-size: 12px; color: #64748B; }
    @media (max-width: 560px) { .as-dock { display: grid; grid-template-columns: 1fr 1fr; } .as-dock a { padding-right: 8px; } }
    @media (prefers-reduced-motion: reduce) { .as-dock a { transition: none; } .as-dock a:hover { transform: none; } }
    .as-body h2 .as-logo { display: inline-block; width: 28px; height: 28px; border-radius: 8px; vertical-align: -6px; margin-right: 8px; border: 0; }
    .as-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 22px 0 26px; max-width: 760px; }
    .as-stats div { background: #fff; border: 1px solid #CCFBF1; border-radius: 14px; padding: 10px; text-align: center; }
    .as-stats b { display: block; font: 800 22px 'Plus Jakarta Sans', sans-serif; color: #0D9488; }
    .as-stats span { font-size: 12px; color: #475569; }
    @media (max-width: 560px) { .as-stats { grid-template-columns: repeat(2, 1fr); } }
    .as-grid { display: grid; gap: 16px; }
    @media (min-width: 860px) { .as-grid { grid-template-columns: 1fr 1fr; } }
    .as-card { display: flex; gap: 16px; padding: 16px; border-radius: 20px; background: #fff; border: 1px solid #E2E8F0; border-top: 4px solid var(--c); box-shadow: 0 10px 30px -20px rgb(15 23 42 / .35); }
    .as-card img { width: 120px; height: auto; align-self: flex-start; border-radius: 14px; border: 1px solid #E2E8F0; flex-shrink: 0; }
    @media (max-width: 480px) { .as-card { flex-direction: column; } .as-card img { width: 100%; max-height: 260px; object-fit: cover; object-position: top; } }
    .as-tag { font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--c); margin-bottom: 4px; }
    .as-body h2 { font-size: 20px; margin-bottom: 6px; }
    .as-body p { color: #334155; font-size: 15px; }
    .as-body ul { margin: 8px 0 10px; padding-left: 18px; font-size: 14px; color: #475569; }
    .as-body li { margin-bottom: 3px; }
    .as-cta { display: inline-block; padding: 8px 14px; border-radius: 10px; background: var(--c); color: #fff; font-weight: 700; font-size: 14px; text-decoration: none; }
    .as-btns { display: flex; flex-wrap: wrap; gap: 8px; }
    .as-cta2 { background: #fff; color: var(--c); border: 1.5px solid var(--c); }
    .as-more { margin-top: 18px; font-size: 14px; color: #64748B; }
    .as-more a { color: #0D9488; font-weight: 600; }
  `,
})
export class AppsShowcase {
  protected readonly stats = [
    { v: '75+', k: 'free tools' },
    { v: '16', k: 'how-to guides' },
    { v: '55+', k: 'YouTube shorts' },
    { v: '7', k: 'Indian languages' },
  ];
  protected readonly apps: App[] = [
    {
      name: 'Spread Apps Tools',
      logo: 'brand/tools-logo.svg',
      tag: 'Live · free web app',
      line: '75+ free tools for India in one place — installable like an app and usable offline.',
      points: [
        'Exam photo & signature resizer with presets for SSC, UPSC, IBPS, TSPSC, APPSC and more',
        'PDF merge, split, compress · EMI, salary, tax, PF and gold calculators',
        'Live gold, petrol and vegetable prices, weather and Telugu panchangam',
        'Price, job, festival and walk reminders as phone notifications',
      ],
      shot: 'spreadapps-tools/1.jpg',
      url: 'https://tools.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'Open Tools',
      color: '#0D9488',
    },
    {
      name: 'Games with friends',
      tag: 'Live · inside Tools',
      line: 'Chess, Sudoku, Tic-Tac-Toe and Rock Paper Scissors — play the computer, pass one phone, or send a link and play online.',
      points: ['Chess coach that explains moves in 7 Indian languages', 'Real-time online rooms — no sign-up, just a link or QR', 'Daily Sudoku with notes, hints and streaks'],
      url: 'https://tools.spreadapps.in/games?utm_source=spreadapps.in',
      cta: 'Play',
      color: '#6366F1',
    },
    {
      name: 'Circles',
      logo: 'brand/circles-logo.svg',
      tag: 'Own product · Jira-style tracker for small teams · web + Android',
      line: 'Simple, budget-friendly project tracking for small teams — and the help desk behind every Spread Apps app.',
      points: ['Tickets flow Open → In Progress → In Review → Done, with files and a full timeline', 'Users report problems from inside Khata, AI-Lab and more — no extra sign-up', 'Push notifications, QR invites, works on web and Android'],
      shot: 'circles/1.jpg',
      url: 'https://circles.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'Open Circles',
      extra: { label: 'Android test app (APK)', href: 'https://dnljgkwekdlrmdzvazkn.supabase.co/storage/v1/object/public/circles-downloads/circles-test.apk' },
      color: '#7C6FF5',
    },
    {
      name: 'Spread Engine',
      logo: 'brand/engine-logo.svg',
      tag: 'Live on npm · developer tool',
      line: 'One command — npm create spread-app — gives a ready Angular app with Tailwind and a deploy setup.',
      points: ['Zero-dependency CLI that works on Windows, macOS and Linux', 'Presets for common app types and your brand colours', 'Free and open; Pro kits planned'],
      url: 'https://engine.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'See Engine',
      color: '#F43F5E',
    },
    {
      name: 'Spread Pulse',
      logo: 'brand/pulse-logo.svg',
      tag: 'Live on npm · developer tool',
      line: 'Add one line to a Node.js API and see what is slow, why, and the code to fix it — in simple English.',
      points: [
        'Shows your code time vs database time for every request',
        'Catches a frozen server, memory leaks and security mistakes',
        'Zero dependencies, runs on your own server — no cloud',
      ],
      shot: 'node-pulse/1.jpg',
      url: 'https://pulse.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'See Pulse',
      color: '#14B8A6',
    },
    {
      name: 'Pay Guard',
      logo: 'brand/pay-logo.svg',
      tag: 'Live on npm · developer tool',
      line: 'See why your Razorpay, Cashfree, PhonePe and Stripe payment webhooks fail or slow down — in simple English.',
      points: [
        'Checks every signature and blocks duplicate payments',
        'Dashboard to see each event and replay a failed one',
        'Zero dependencies, runs on your own server — no payment data leaves it',
      ],
      shot: 'pay-guard/1.jpg',
      url: 'https://pay.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'See Pay Guard',
      color: '#0D9488',
    },
    {
      name: 'Spread Studio',
      logo: 'brand/studio-logo.svg',
      tag: 'Free web app · for everyone',
      line: 'Make Shorts and Reels, record your screen and make pretty screenshots — right in the browser, nothing uploaded.',
      points: [
        'Videos + photos into a Short with title, captions, logo and music',
        'Screen recording with your voice, then one click to a Short',
        'Screenshots with backgrounds, arrows, boxes and blur',
      ],
      shot: 'spread-studio/1.jpg',
      url: 'https://studio.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'Open Spread Studio',
      color: '#2DD4BF',
    },
    {
      name: 'Spread Apps Khata',
      logo: 'brand/khata-logo.svg',
      tag: 'Live · digital khata book for small shops',
      line: 'Run a small shop from your phone: customer credit, stock, vendor purchases and online orders in one simple app.',
      points: ['Your own store page where customers place orders', 'Low-stock reminders every morning', 'Snap a vendor bill and AI fills in the purchase'],
      url: 'https://khata.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'Open Khata',
      extra: { label: 'Get your login code on WhatsApp', href: 'https://wa.me/918500913198?text=Hi%2C%20I%20would%20like%20to%20try%20Spread%20Apps%20Khata.%20Please%20send%20my%20login%20code.' },
      color: '#0D9488',
    },
    {
      name: 'Spread Apps AI-Lab',
      logo: 'brand/ailab-logo.png',
      tag: 'Live · software for diagnostic labs',
      line: 'Run a diagnostic lab from one screen: patient tokens in seconds, live sample tracking, result entry with ranges and PDF reports sent on WhatsApp.',
      points: ['Every lab gets its own branded website on its own sub-domain', 'Roles for owner, reception, technician and pathologist', 'Gemini explains lab reports in plain language'],
      shot: 'ai-lab/1.jpg',
      url: 'https://ailab.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'See AI-Lab',
      extra: { label: 'Book a demo on WhatsApp', href: 'https://wa.me/918500913198?text=Hi%2C%20I%20would%20like%20a%20demo%20of%20Spread%20Apps%20AI-Lab%20for%20my%20lab.' },
      color: '#6366F1',
    },
    {
      name: 'DB Spread Bot',
      logo: 'brand/dbbot-logo.svg',
      tag: 'Live · AI assistant for Supabase databases',
      line: 'Ask your database questions in plain English — even casual Hinglish — and get the answer with an explanation.',
      points: ['Connect a Supabase project in one click, pick any schema', 'Google Gemini turns a question into one safe SQL query — shown first, run when you choose', 'Explains tables, functions, triggers and security rules in plain words'],
      url: 'https://dbbot.spreadapps.in/?utm_source=spreadapps.in',
      cta: 'Open DB Spread Bot',
      color: '#0EA5E9',
    },
    {
      name: 'Accounts Manager',
      tag: 'PWA · small business · private, no public demo',
      line: 'A simple app for subscription resellers to track customers, plans and payments — their own Google Sheet is the database.',
      points: ['No server to run: data stays in the seller’s Google account', 'Installable PWA that works on any phone'],
      color: '#22C55E',
    },
  ];

  /** One-line labels for the quick row under the headline. */
  private readonly short: Record<string, string> = {
    'Spread Apps Tools': '75+ free tools',
    'Spread Engine': 'Angular app starter',
    'Spread Pulse': 'Node.js speed check',
    'Pay Guard': 'Payment webhook check',
    'Spread Studio': 'Shorts + screenshots',
    'Spread Apps Khata': 'Shop khata book',
    'Spread Apps AI-Lab': 'Lab software',
    Circles: 'Team tracker + help desk',
    'DB Spread Bot': 'Ask your database',
  };
  protected readonly dock = this.apps
    .filter((a) => a.logo && a.url && !a.noDock)
    .map((a) => ({ ...a, short: this.short[a.name] ?? a.tag }));
}
