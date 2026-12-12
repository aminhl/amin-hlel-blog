import {Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {map} from 'rxjs';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {lucideChevronLeft, lucideChevronRight} from '@ng-icons/lucide';
import {HlmButton} from '@spartan-ng/helm/button';
import {HlmIcon} from '@spartan-ng/helm/icon';
import {BLOG_POSTS} from '../../services/blog-posts';
import {BlogCard} from '../blog/blog-card/blog-card';

const PAGE_SIZE = 10;

/** Page numbers to show, with `null` standing for a "…" gap. */
export function pageWindow(current: number, total: number): (number | null)[] {
  if (total <= 7) return Array.from({length: total}, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(null);
    out.push(p);
  });
  return out;
}

@Component({
  selector: 'app-posts',
  imports: [BlogCard, RouterLink, HlmButton, HlmIcon, NgIcon],
  providers: [provideIcons({lucideChevronLeft, lucideChevronRight})],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  /** Newest first */
  private readonly allPosts = [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  protected readonly tags = [...new Set(BLOG_POSTS.flatMap((p) => p.tags))].sort((a, b) =>
    a.localeCompare(b),
  );

  /** Active tag and page come from the URL so filtered / paged views are linkable. */
  protected readonly activeTag = computed(() => this.params().get('tag'));

  private readonly filtered = computed(() => {
    const tag = this.activeTag();
    return tag ? this.allPosts.filter((p) => p.tags.includes(tag)) : this.allPosts;
  });

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / PAGE_SIZE)));

  /** Clamped to a valid page, so ?page=999 or ?page=abc still shows something. */
  protected readonly page = computed(() => {
    const requested = Number.parseInt(this.params().get('page') ?? '1', 10);
    return Math.min(Math.max(Number.isNaN(requested) ? 1 : requested, 1), this.totalPages());
  });

  protected readonly posts = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;
    return this.filtered().slice(start, start + PAGE_SIZE);
  });

  protected readonly range = computed(() => {
    const total = this.filtered().length;
    const from = total === 0 ? 0 : (this.page() - 1) * PAGE_SIZE + 1;
    return {from, to: Math.min(this.page() * PAGE_SIZE, total), total};
  });

  protected readonly pages = computed(() => pageWindow(this.page(), this.totalPages()));

  /** Query params for a page link: keep the tag, drop `page` for page 1. */
  protected pageParams(page: number) {
    return {tag: this.activeTag() ?? null, page: page > 1 ? page : null};
  }
}
