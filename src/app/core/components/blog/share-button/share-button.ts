import {Component, DOCUMENT, inject, input, signal} from '@angular/core';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideCheck, lucideShare2} from '@ng-icons/lucide';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';

/** Uses the native share sheet when available, otherwise copies the page URL. */
@Component({
  selector: 'app-share-button',
  imports: [NgIcon, HlmIcon, HlmButton],
  providers: [provideIcons({lucideShare2, lucideCheck})],
  template: `
    <button type="button" hlmBtn variant="outline" size="sm" class="h-7 text-[0.8rem]" (click)="share()">
      <ng-icon hlm size="sm" [name]="copied() ? 'lucideCheck' : 'lucideShare2'" aria-hidden="true" />
      {{ copied() ? 'Link copied' : 'Share' }}
    </button>
  `,
})
export class ShareButton {
  readonly title = input.required<string>();

  private readonly document = inject(DOCUMENT);
  protected readonly copied = signal(false);

  protected async share() {
    const url = this.document.location.href;
    const nav = this.document.defaultView?.navigator;
    if (!nav) {
      return;
    }

    if (nav.share) {
      try {
        await nav.share({title: this.title(), url});
      } catch {
        // user dismissed the share sheet
      }
      return;
    }

    try {
      await nav.clipboard.writeText(url);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // clipboard unavailable (e.g. insecure context): nothing to do
    }
  }
}
