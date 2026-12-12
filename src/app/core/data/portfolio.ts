import {Profile, Stat, TechItem} from '../models/Portfolio';

// ---------------------------------------------------------------------------
// TODO: replace every placeholder below with real content.
// Everything shown on the home page is driven from this file.
// ---------------------------------------------------------------------------

export const PROFILE: Profile = {
  name: 'Amin Hlel',
  shortName: 'amin',
  title: 'Backend Software Engineer',
  interests:
    'Interested in database internals, networking protocols and distributed systems.',
  tagline:
    'I work on backend services day to day, and I enjoy learning how to make them more reliable, efficient and secure. This blog is where I write down what I learn along the way.',
  location: 'Lyon, France',
  email: 'amin.hlel.se@gmail.com',
  resumeUrl: undefined, // TODO: e.g. 'cv.pdf' placed in /public
  about: [
    'TODO: A short paragraph about you: years of experience, where you work, and what you spend most of your time building.',
    'TODO: What you are curious about: networking protocols, operating systems, database internals, distributed systems.',
  ],
  socials: [
    {label: 'GitHub', href: 'https://github.com/aminhl', icon: 'remixGithubLine'},
    {label: 'LinkedIn', href: 'https://www.linkedin.com/in/aminhlel/', icon: 'remixLinkedinFill'},
  ],
};

export const STATS: Stat[] = [
  {value: '3+', label: 'Years of experience'}, // TODO
  {value: '20+', label: 'Repositories'}, // TODO
  {value: '500+', label: 'Contributions'}, // TODO
  {value: '3', label: 'Articles written'}, // TODO
];

export const TECH_STACK: TechItem[] = [
  {name: 'Java', icon: 'simpleOpenjdk'},
  {name: 'Spring Boot', icon: 'simpleSpringboot'},
  {name: 'Spring Batch', icon: 'simpleSpring'},
  {name: 'Go', icon: 'simpleGo'},
  {name: 'Keycloak', icon: 'simpleKeycloak'},
  {name: 'PostgreSQL', icon: 'simplePostgresql'},
  {name: 'MySQL', icon: 'simpleMysql'},
  {name: 'Apache Kafka', icon: 'simpleApachekafka'},
  {name: 'Docker', icon: 'simpleDocker'},
  {name: 'Kubernetes', icon: 'simpleKubernetes'},
  {name: 'OpenShift', icon: 'simpleRedhatopenshift'},
  {name: 'GitHub Actions', icon: 'simpleGithubactions'},
  {name: 'Git', icon: 'simpleGit'},
  {name: 'Wireshark', icon: 'simpleWireshark'},
  {name: 'Prometheus', icon: 'simplePrometheus'},
  {name: 'Grafana', icon: 'simpleGrafana'},
  {name: 'TypeScript', icon: 'simpleTypescript'},
  {name: 'Angular', icon: 'simpleAngular'},
  {name: 'Tailwind CSS', icon: 'simpleTailwindcss'},
];
