import {Component, input} from '@angular/core';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideCircleCheck, lucideInfo, lucideOctagonAlert, lucideTriangleAlert} from '@ng-icons/lucide';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {InlineText} from '../inline-text/inline-text';
import {BlogCalloutBlock, BlogContentBlock} from '../../../models/Blog';

@Component({
  selector: 'app-blog-content-renderer',
  imports: [NgIcon, HlmIcon, InlineText],
  providers: [provideIcons({lucideInfo, lucideTriangleAlert, lucideCircleCheck, lucideOctagonAlert})],
  templateUrl: './blog-content-renderer.html',
  styleUrl: './blog-content-renderer.css',
})
export class BlogContentRenderer {
  readonly content = input.required<BlogContentBlock[]>();

  protected readonly calloutIcons: Record<BlogCalloutBlock['variant'], string> = {
    info: 'lucideInfo',
    warning: 'lucideTriangleAlert',
    success: 'lucideCircleCheck',
    danger: 'lucideOctagonAlert',
  };
}
