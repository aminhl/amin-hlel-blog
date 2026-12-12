import {Component} from '@angular/core';
import {NgIcon, provideIcons} from '@ng-icons/core';
import {
  simpleAngular,
  simpleApachekafka,
  simpleDocker,
  simpleGit,
  simpleGithubactions,
  simpleGo,
  simpleGrafana,
  simpleKeycloak,
  simpleKubernetes,
  simpleMysql,
  simpleOpenjdk,
  simplePostgresql,
  simplePrometheus,
  simpleRedhatopenshift,
  simpleSpring,
  simpleSpringboot,
  simpleTailwindcss,
  simpleTypescript,
  simpleWireshark,
} from '@ng-icons/simple-icons';
import {SectionHeading} from '../../../../shared/components/section-heading/section-heading';
import {TECH_STACK} from '../../../data/portfolio';

@Component({
  selector: 'app-tech-stack',
  imports: [NgIcon, SectionHeading],
  // Every icon used in TECH_STACK must be registered here.
  providers: [
    provideIcons({
      simpleAngular,
      simpleApachekafka,
      simpleDocker,
      simpleGit,
      simpleGithubactions,
      simpleGo,
      simpleGrafana,
      simpleKeycloak,
      simpleKubernetes,
      simpleMysql,
      simpleOpenjdk,
      simplePostgresql,
      simplePrometheus,
      simpleRedhatopenshift,
      simpleSpring,
      simpleSpringboot,
      simpleTailwindcss,
      simpleTypescript,
      simpleWireshark,
    }),
  ],
  template: `
    <section id="tech-stack" class="mt-16" aria-labelledby="tech-stack-heading">
      <app-section-heading eyebrow="Toolbox" title="Tech I use" headingId="tech-stack-heading" />
      <ul class="flex flex-wrap gap-3">
        @for (tech of stack; track tech.name) {
          <li
            class="group inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand/40"
          >
            <ng-icon
              [name]="tech.icon"
              size="1.1rem"
              class="text-muted-foreground transition-colors group-hover:text-brand"
              aria-hidden="true"
            />
            {{ tech.name }}
          </li>
        }
      </ul>
    </section>
  `,
})
export class TechStack {
  protected readonly stack = TECH_STACK;
}
