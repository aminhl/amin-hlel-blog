import { Routes } from '@angular/router';
import {BlogArticlePage} from './core/components/blog/blog-article-page/blog-article-page';
import {Home} from './core/components/home/home';
import {Posts} from './core/components/posts/posts';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: 'posts/:slug',
    component: BlogArticlePage,
  },
  {
    path: 'posts',
    component: Posts,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
