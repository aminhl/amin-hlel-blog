import {Component, input} from '@angular/core';
import {DatePipe} from '@angular/common';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideCalendar, lucideClock} from '@ng-icons/lucide';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {BlogPost} from '../../../models/Blog';
import {ShareButton} from '../share-button/share-button';

@Component({
  selector: 'app-blog-header',
  imports: [DatePipe, NgIcon, HlmIcon, ShareButton],
  providers: [provideIcons({lucideCalendar, lucideClock})],
  templateUrl: './blog-header.html',
  styleUrl: './blog-header.css',
})
export class BlogHeader {
  readonly post = input.required<BlogPost>();
}
