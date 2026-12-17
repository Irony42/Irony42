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
              LibVLCSharp, xUnit.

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
              Latest release: v3.25.2 (16 December 2026).

       github.com/Irony42/faunix
              Sorts trail-camera videos on Windows: imports the SD card,
              names each file after the time it was filmed, sorts with
              one key, exports clips to MP4. WPF, LibVLCSharp, ffmpeg.

       github.com/Irony42/Thermonitor
              Live PC temperatures on Windows. LibreHardwareMonitor,
              Server-Sent Events, charts drawn in canvas.

   Private repositories
       hystoir
              Go back to any day, year or decade: events, number-one
              songs, prices, weather. Astro and Svelte, data imported
              from Wikidata and Wikimedia, served by a Cloudflare Worker.

       wattor
              Power use of the PC and what it costs, priced with EDF
              Tempo. A Windows service records it, a WebView2 window
              shows it. .NET 10, SQLite.

       extinctor
              Telegram bot: turn the water heater off on EDF Tempo red
              days. Cloudflare Worker with a cron trigger.

       plantator
              One HTML file, read on a phone in the field, to plant
              1,020 trees.

       eventslide-site, eventslide-infra
              The marketing site of EventSlide (Astro, seven languages)
              and the ops of its hosted instance.

HISTORY
       2013   Joins Shortways.
       2023   First EventSlide, written in Deno.
       2026   EventSlide rebuilt on Node.js: 2.0 in September, 3.0 in
              October. Thermonitor, Hystoir, Wattor and Faunix follow.

SEE ALSO
       eventslide(8), faunix(1), thermonitor(8), linkedin(7)

BUGS
       Report them in the issue tracker of the relevant repository.

Laval                            December 2026                     IRONY42(1)
```

<samp>
<a href="https://github.com/Irony42/EventSlide">eventslide</a> ·
<a href="https://eventslide.fr">eventslide.fr</a> ·
<a href="https://github.com/Irony42/faunix">faunix</a> ·
<a href="https://github.com/Irony42/Thermonitor">thermonitor</a>
</samp>
