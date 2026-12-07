import { Component } from '@angular/core';

interface ExperienceItem {
  year: string;
  role: string;
  description: string;
  tags?: string[];
  open: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  items: ExperienceItem[] = [
    {
      year: 'JAN 2020 — NOV 2026',
      role: 'Senior Software Engineer — Team Lead, HQMS · Suvarna Technosoft',
      description:
        'Joined as Junior Software Engineer and was promoted to Software Engineer, then Senior Software Engineer. Led the HQMS team (Oct 2025 – Nov 2026): a multi-tenant NABH hospital quality platform with 11 modules, role-based security, JWT authentication and approval workflows. Before that: HrView (HR portal), EduKares (university ERP) and a hospital app for NFC.',
      open: false,
    },
    {
      year: '2026 — PRESENT',
      role: 'Independent Developer, Spread Apps',
      description:
        'Independent, self-directed projects and freelance client work, built and deployed end to end — from database design to production.',
      tags: ['Circles', 'Spread Apps Tools', 'Spread Pulse', 'Pay Guard', 'Spread Studio', 'Spread Apps AI-Lab', 'OTT Money Saver'],
      open: false,
    },
  ];

  toggle(item: ExperienceItem) {
    item.open = !item.open;
  }
}
