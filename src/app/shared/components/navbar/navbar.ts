import {Component, inject, signal} from '@angular/core';
import {NavigationEnd, Router, RouterLink, RouterLinkActive} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {filter} from 'rxjs';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideMenu, lucideX} from '@ng-icons/lucide';
import {remixGithubLine, remixLinkedinFill, remixTwitterXFill} from '@ng-icons/remixicon';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {ThemeToggler} from '../theme-toggler/theme-toggler';
import {PROFILE} from '../../../core/data/portfolio';

interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggler, NgIcon, HlmIcon, HlmButton],
  providers: [provideIcons({lucideMenu, lucideX, remixGithubLine, remixLinkedinFill, remixTwitterXFill})],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected readonly profile = PROFILE;
  protected readonly menuOpen = signal(false);

  protected readonly links: NavLink[] = [
    {label: 'Blog', path: '/posts'},
    {label: 'Contact', path: '/', fragment: 'contact'},
  ];

  constructor() {
    // Close the mobile menu whenever navigation happens.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuOpen.set(false));
  }

  protected toggleMenu() {
    this.menuOpen.update((open) => !open);
  }
}
