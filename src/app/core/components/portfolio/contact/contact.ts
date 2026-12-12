import {Component, DOCUMENT, inject, signal} from '@angular/core';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideArrowUpRight, lucideCheck, lucideCopy, lucideMail} from '@ng-icons/lucide';
import {remixGithubLine, remixLinkedinFill} from '@ng-icons/remixicon';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {PROFILE} from '../../../data/portfolio';

@Component({
  selector: 'app-contact',
  imports: [NgIcon, HlmIcon, HlmButton],
  providers: [
    provideIcons({lucideArrowUpRight, lucideCheck, lucideCopy, lucideMail, remixGithubLine, remixLinkedinFill}),
  ],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly copied = signal(false);
  private readonly document = inject(DOCUMENT);

  protected async copyEmail() {
    try {
      await this.document.defaultView?.navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // clipboard unavailable: the mailto button still works
    }
  }
}
