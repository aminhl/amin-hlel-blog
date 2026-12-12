import {Component, input} from '@angular/core';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideArrowRight} from '@ng-icons/lucide';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {BlogPost} from '../../../models/Blog';

@Component({
  selector: 'app-blog-card',
  imports: [RouterLink, DatePipe, NgIcon, HlmIcon, HlmButton],
  providers: [provideIcons({lucideArrowRight})],
  templateUrl: './blog-card.html',
  styleUrl: './blog-card.css',
})
export class BlogCard {
  readonly post = input.required<BlogPost>();
}
