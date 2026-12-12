import {Component} from '@angular/core';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideMail} from '@ng-icons/lucide';
import {remixGithubLine, remixLinkedinFill, remixTwitterXFill} from '@ng-icons/remixicon';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {PROFILE} from '../../../core/data/portfolio';

@Component({
  selector: 'app-footer',
  imports: [NgIcon, HlmIcon, HlmButton],
  providers: [provideIcons({lucideMail, remixGithubLine, remixLinkedinFill, remixTwitterXFill})],
  template: `
    <footer class="mt-16 border-t border-border/60">
      <div
        class="mx-auto flex w-full max-w-6xl flex-col-reverse items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6"
      >
        <p class="text-sm text-muted-foreground">
          © {{ year }} {{ profile.name }}. All rights reserved.
        </p>
        <div class="flex items-center gap-1">
          @for (social of profile.socials; track social.label) {
            <a
              hlmBtn
              size="icon"
              variant="ghost"
              [href]="social.href"
              target="_blank"
              rel="noopener noreferrer"
              [attr.aria-label]="social.label"
            >
              <ng-icon hlm size="sm" [name]="social.icon" aria-hidden="true" />
            </a>
          }
          <a hlmBtn size="icon" variant="ghost" [href]="'mailto:' + profile.email" aria-label="Email">
            <ng-icon hlm size="sm" name="lucideMail" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
