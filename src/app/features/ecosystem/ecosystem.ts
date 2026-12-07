import { Component } from '@angular/core';

interface EcoChild {
  name: string;
  status: string;
  barStyle: string;
  future?: boolean;
  /** Not shown on the site (kept for later) */
  hidden?: boolean;
}

@Component({
  selector: 'app-ecosystem',
  standalone: true,
  imports: [],
  templateUrl: './ecosystem.html',
  styleUrl: './ecosystem.css',
})
export class Ecosystem {
  private readonly all: EcoChild[] = [
    {
      name: 'Circles',
      status: 'Tracker + help desk',
      barStyle: 'linear-gradient(90deg,#7C6FF5,#F0A8DC,#F2896B,#22B8A0)',
    },
    // Hidden while employed elsewhere — set hidden: false to show it again
    { name: 'Hospital MS', status: 'Multi-tenant', barStyle: '#0F766E', hidden: true },
    // Hidden while employed elsewhere — set hidden: false to show again
    { name: 'AI-Lab', status: 'Lab SaaS', barStyle: 'linear-gradient(90deg,#6366F1,#8B5CF6,#10B981)' },
    { name: 'Khata', status: 'Shop khata', barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#F43F5E)' },
    { name: 'Tools', status: 'Free tools', barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#5EEAD4)' },
    { name: 'Engine', status: 'Live on npm', barStyle: 'linear-gradient(90deg,#0D9488,#5EEAD4,#F43F5E)' },
    { name: 'Pulse', status: 'Live on npm', barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#F43F5E)' },
    { name: 'Pay Guard', status: 'Live on npm', barStyle: 'linear-gradient(90deg,#0D9488,#14B8A6,#0F172A)' },
    { name: 'Studio', status: 'Free web app', barStyle: 'linear-gradient(90deg,#0D9488,#2DD4BF,#F43F5E)' },
    { name: 'DB Spread Bot', status: 'AI for databases', barStyle: 'linear-gradient(90deg,#0EA5E9,#6366F1,#14B8A6)' },
  ];

  protected readonly children = this.all.filter((c) => !c.hidden);
}
