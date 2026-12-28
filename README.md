```
IRONY42(1)                  GitHub Profile Manual                  IRONY42(1)

NAME
       irony42 - full-stack developer, Laval, France

SYNOPSIS
       irony42 [OPTION]... [PROBLEM]

DESCRIPTION
       Pierre has been writing software at Shortways since 2013, with a
       one-year detour at Fiteco. Shortways puts contextual help inside the
       business applications people use at work. He works on all of it:
       the assistant that runs in the browser, the services behind it and
       the platform they run on.

       Outside work he builds side projects end to end: domain model,
       tests, release pipeline, and the server they run on.

OPTIONS
   Day job
       --browser
              TypeScript, React, Redux, Next.js.

       --server
              Scala (Akka HTTP), Node.js (Express, Koa, NestJS). MySQL,
              MongoDB, Redis.

       --aws  EKS, Aurora MySQL, ElastiCache (Redis), OpenSearch,
              DynamoDB, S3 behind CloudFront, SNS, IAM. Production,
              preprod, a pentest environment and a disaster-recovery
              environment.

       --kubernetes
              About thirty services on EKS behind an NGINX ingress,
              scaled by horizontal pod autoscalers and the cluster
              autoscaler, with metrics-server, Prometheus and cron
              jobs. Pods reach AWS through IAM roles for service
              accounts.

       --terraform
              The AWS side as code: one module per component (EKS,
              Aurora, ElastiCache, OpenSearch, DynamoDB, CDN, logs),
              state in S3. The same code, with other variables, builds
              the disaster-recovery environment.

       --build
              Docker, Jenkins.

       --sso  SAML, OpenID Connect, OAuth2.

   Side projects
       --node Node.js 24, Express, Hono, Zod, SQLite. sharp and ffmpeg
              for photos and videos.

       --web  React, Vite, TanStack Query, Astro, Svelte 5, service
              workers. Pages checked with axe (WCAG 2.2 AA) and
              Lighthouse. Interfaces in seven languages.

       --edge Cloudflare Workers: cron triggers, static assets, Durable
              Objects.

       --dotnet
              C#, .NET 10, WPF, WinForms and WebView2, Windows services,
              USB HID, LibVLCSharp, NAudio, xUnit.

       --design
              Hexagonal architecture, decisions written down as ADRs.

       --test Vitest, Testing Library, Playwright, fast-check, node:test.
              Tests first.

       --ship Multi-arch Docker images signed with cosign, with an SBOM
              and a vulnerability scan. OWASP ZAP in CI. release-please
              for versions and changelogs.

       --ops  One small production on OVHcloud: Caddy, Docker Compose,
              cloud-init, systemd timers, restic backups, secrets in sops
              and age. Alerts sent to Telegram.

       --agents
              Claude Code with project skills, hooks and a review agent.
              At work: project rules, review checklists, and a bot that
              triages Dependabot PRs.

       --tried
              Deno, Gemini API, Firebase.

ENVIRONMENT
       LANG   fr_FR.UTF-8. en_US is fully supported. de_DE is partial.

FILES
       github.com/Irony42/EventSlide
              Live photo wall for events. Guests send photos from their
              phone, with no app and no account. Self-hosted, or at
              eventslide.fr. In seven languages.
              Latest release: v3.28.0 (28 December 2026).

       github.com/Irony42/Batonator
              Scoreboard of a team's bad jokes: one tally mark per joke,
              votes, a top 10 and a monthly recap. Every action goes to
              an append-only event log. React, Hono, SQLite, on
              Cloudflare Workers or in Docker.

       github.com/Irony42/faunix
              Sorts trail-camera videos on Windows: imports the SD card,
              names each file after the time it was filmed, sorts with
              one key, exports clips to MP4. WPF, LibVLCSharp, ffmpeg.

       github.com/Irony42/Luminator
              Lighting effects for a Razer Ornata Chroma keyboard, from
              the Windows tray: campfire, aurora, ocean, an equaliser
              that follows the sound of the PC. Colours go straight to
              the keyboard over USB.

       github.com/Irony42/Thermonitor
              Live PC temperatures on Windows. LibreHardwareMonitor,
              Server-Sent Events, charts drawn in canvas.

SEE ALSO
       eventslide(8), batonator(8), faunix(1), luminator(1),
       thermonitor(8), linkedin(7)

BUGS
       Report them in the issue tracker of the relevant repository.

Laval                            December 2026                     IRONY42(1)
```

<samp>
<a href="https://github.com/Irony42/EventSlide">eventslide</a> ·
<a href="https://eventslide.fr">eventslide.fr</a> ·
<a href="https://github.com/Irony42/Batonator">batonator</a> ·
<a href="https://github.com/Irony42/faunix">faunix</a> ·
<a href="https://github.com/Irony42/Luminator">luminator</a> ·
<a href="https://github.com/Irony42/Thermonitor">thermonitor</a>
</samp>
