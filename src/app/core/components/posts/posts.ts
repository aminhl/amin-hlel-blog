import {Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {map} from 'rxjs';
import {HlmButton} from '@spartan-ng/helm/button';
import {BLOG_POSTS} from '../../services/blog-posts';
import {BlogCard} from '../blog/blog-card/blog-card';

@Component({
  selector: 'app-posts',
  imports: [BlogCard, RouterLink, HlmButton],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  private readonly route = inject(ActivatedRoute);

  /** Newest first */
  private readonly allPosts = [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  protected readonly tags = [...new Set(BLOG_POSTS.flatMap((p) => p.tags))].sort((a, b) =>
    a.localeCompare(b),
  );

  /** Active tag comes from `?tag=` so filtered views are linkable. */
  protected readonly activeTag = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('tag'))),
    {initialValue: null},
  );

  protected readonly posts = computed(() => {
    const tag = this.activeTag();
    return tag ? this.allPosts.filter((p) => p.tags.includes(tag)) : this.allPosts;
  });
}
