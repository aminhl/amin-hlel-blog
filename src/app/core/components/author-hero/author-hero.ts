import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideArrowRight, lucideDownload, lucideMail, lucideMapPin} from '@ng-icons/lucide';
import {remixGithubLine, remixLinkedinFill, remixTwitterXFill} from '@ng-icons/remixicon';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {PROFILE} from '../../data/portfolio';

@Component({
  selector: 'app-author-hero',
  imports: [RouterLink, HlmButton, HlmIcon, NgIcon],
  providers: [
    provideIcons({
      lucideArrowRight,
      lucideDownload,
      lucideMail,
      lucideMapPin,
      remixGithubLine,
      remixLinkedinFill,
      remixTwitterXFill,
    }),
  ],
  templateUrl: './author-hero.html',
  styleUrl: './author-hero.css',
})
export class AuthorHero {
  protected readonly profile = PROFILE;
}
