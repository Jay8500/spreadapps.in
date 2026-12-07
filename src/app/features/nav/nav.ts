import { Component, inject } from '@angular/core';
import { ContactService } from '../../core/services/contact';

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  protected readonly contact = inject(ContactService);
  /** One nav for desktop and mobile (on mobile the links open as a full-screen menu). */
  readonly links = [
    { href: '#apps', label: 'Apps' },
    { href: '#portfolio', label: 'About me' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#services', label: 'Services' },
    { href: '/guides', label: 'Guides' },
    { href: '#contact', label: 'Contact' },
  ];
  isOpen = false;
  open() { this.isOpen = true; }
  close() { this.isOpen = false; }
}
