import {Component} from '@angular/core';

/** Thin bar at the top of the viewport that fills as the page scrolls (CSS scroll-driven animation). */
@Component({
  selector: 'app-reading-progress',
  template: `<div class="progress-bar fixed inset-x-0 top-0 z-50 h-1 bg-brand" aria-hidden="true"></div>`,
  styles: `
    .progress-bar {
      transform-origin: left;
      transform: scaleX(0);
    }

    @supports (animation-timeline: scroll()) {
      .progress-bar {
        animation: grow-progress linear forwards;
        animation-timeline: scroll(root block);
      }
    }

    @keyframes grow-progress {
      from {
        transform: scaleX(0);
      }
      to {
        transform: scaleX(1);
      }
    }
  `,
})
export class ReadingProgress {}
