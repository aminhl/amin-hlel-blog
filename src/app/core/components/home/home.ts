import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {AuthorHero} from '../author-hero/author-hero';
import {TechStack} from '../portfolio/tech-stack/tech-stack';
import {Contact} from '../portfolio/contact/contact';
import {BlogCard} from '../blog/blog-card/blog-card';
import {BLOG_POSTS} from '../../services/blog-posts';

@Component({
  selector: 'app-home',
  imports: [AuthorHero, TechStack, BlogCard, Contact, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  /** Three most recent posts */
  protected readonly posts = [...BLOG_POSTS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
}
