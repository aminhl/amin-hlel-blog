import {Component, input} from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <header class="mb-8">
      <p class="font-mono text-xs font-medium uppercase tracking-widest text-brand">{{ eyebrow() }}</p>
      <h2 [id]="headingId()" class="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-2 max-w-2xl text-muted-foreground">{{ subtitle() }}</p>
      }
    </header>
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
  readonly subtitle = input<string>();
}
