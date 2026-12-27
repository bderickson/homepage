import type { Content } from './types';

// All site copy lives here, for both the homepage and /work/.
export const content: Content = {
  name: 'Brian Derickson',
  // Shown in search results only, not on the page.
  description: 'Brian Derickson: technical leader in cloud infrastructure, Kubernetes, and software development.',
  siteUrl: 'https://derickson.me',
  // Rendered from assets/og.html; see the README to regenerate it.
  previewImage: { src: '/og.png' },
  photo: { src: '/photo.jpg' },
  about: [
    "I'm a software and infrastructure leader with a broad background. I've written software, run Kubernetes and cloud infrastructure, been a team of one, and built a department of more than 20 engineers across several continents. I like doing work that makes a difference, with people who want the same thing.",
    "Outside of work, I'm a husband and a dad of three. I'm always looking for ways to automate and improve our busy lives, and I build games inspired by my kids.",
    'My projects are below. Have fun with them, and send me feedback!',
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bderickson/' },
    { label: 'Resume', href: '/resume.pdf' },
    { label: 'GitHub', href: 'https://github.com/bderickson' },
    { label: 'Email', href: 'mailto:brian.r.derickson@gmail.com' },
  ],
  // A project gets a repoUrl once its repo is public.
  projects: [
    {
      name: 'Pilfer',
      description:
        'A stealth game about a jealous penguin who sneaks through sleeping houses, stealing Christmas one town at a time.',
      liveUrl: 'https://pilfer.derickson.me',
    },
    {
      name: 'Would You Rather',
      description: 'Find out how alike you and a friend are with these ridiculous prompts.',
      liveUrl: 'https://wyr.derickson.me',
      repoUrl: 'https://github.com/bderickson/would-you-rather',
    },
    {
      name: 'Mana Tracker',
      description: 'A simple way to track mana usage with the Nimble ruleset for D&D.',
      liveUrl: 'https://mana.derickson.me',
      repoUrl: 'https://github.com/bderickson/mana-tracker',
    },
    {
      name: "Today's Excuses",
      description: "Need a silly astrological excuse for why something isn't working? Look no further!",
      liveUrl: 'https://excuses.derickson.me',
      repoUrl: 'https://github.com/bderickson/excuses',
    },
    {
      name: 'STL Seasons',
      description: 'St. Louis has 13 seasons. This is a fork of 12seasons.nyc, updated for STL.',
      liveUrl: 'https://stlseasons.com',
      repoUrl: 'https://github.com/bderickson/stl-seasons',
    },
    {
      name: 'Planet Wars',
      description: 'A simple game of planetary conquest, built with my son.',
      liveUrl: 'https://planet-wars.derickson.me',
    },
    {
      name: 'Wheel of Whatever',
      description: 'A big, loud, colorful spinny wheel for deciding things, like what to get my wife.',
      liveUrl: 'https://wheel.derickson.me',
      repoUrl: 'https://github.com/bderickson/wheel-of-whatever',
    },
  ],
  // Hardware and home projects, mostly built on other people's open-source work.
  otherProjects: [
    {
      name: 'NHL Scoreboard',
      description: "A Raspberry Pi and an LED matrix that show live NHL scores. Let's go Blues!",
      links: [{ label: 'nhl-led-scoreboard', href: 'https://github.com/falkyre/nhl-led-scoreboard' }],
      image: {
        src: '/nhl-scoreboard.jpg',
        alt: 'LED scoreboard glowing blue on a shelf, showing two team logos and a 1-1 game in the third period',
      },
    },
    {
      name: 'Family Dashboard',
      description:
        "We're a busy family, so I put our Google Calendar on the wall, with color-coded events to help us keep track of who needs to be where. It's an extra monitor and a Raspberry Pi running MagicMirror², plus a small electrical project to add an outlet. I also wrote MMM-DadJoke, a small open-source MagicMirror² module that pulls a fresh dad joke from GroanDeck every hour. The jokes are my favorite part, and my family's too, though they won't admit it.",
      links: [
        { label: 'MagicMirror²', href: 'https://github.com/MagicMirrorOrg/MagicMirror' },
        { label: 'GroanDeck', href: 'https://groandeck.com/' },
      ],
      repoUrl: 'https://github.com/bderickson/MMM-DadJoke',
      image: {
        src: '/family-dashboard.jpg',
        wide: true,
        alt: 'Wall display with a color-coded calendar (event names hidden), the weather, the time, and a dad joke: What do you call a well-dressed lion? A dandy lion.',
      },
    },
  ],
  // The /work/ page.
  work: {
    linkLabel: 'Learn more about my professional life',
    title: 'Work',
    description: 'Stories from leading infrastructure teams, and what former managers say about working with Brian.',
    intro: [
      "I started out writing software, moved into Kubernetes and cloud infrastructure, and now lead an infrastructure department. What ties it all together is that I like understanding complex systems. That's what draws me to both the technical and the managerial sides of my work, and it's why I love history and long book series with lots of world-building.",
      "The best solutions I've been part of came from a group of people who all understood the problem. I like helping a team get to that point, whether we're working through an outage with engineers or planning something new with Finance, HR, or Sales. One person might move faster, but a team goes further.",
    ],
    quotes: [
      {
        text: 'Brian always seeks a complete understanding of complex systems and strives to build the right mental model not only for himself, but for an entire team.',
        by: 'Matt, former manager (2020)',
      },
      {
        text: 'Simply put, the company feels better when Brian is on top of a problem.',
        by: 'Bob, former manager (2022)',
      },
      {
        text: 'He leads with a servant-leader mindset, sharing credit freely, staying approachable and protecting the team when things go wrong rather than placing blame.',
        by: 'Kelly, former manager (2025)',
      },
    ],
    // Ideas drawn from past reviews. Replace each with the real story: what was going on, who was involved, what the group did, how it turned out.
    stories: [
      {
        title: 'Making AI work for a team',
        body: [
          "AI tools are great at helping one person move faster. Helping a team go further is harder, and that's the problem I keep coming back to.",
          "It started with me. After seeing what our early AI adopters were doing, I gave Claude context across the 20+ platforms I manage, which made writing project requirements and guidance much easier. That grew into an infrastructure plugin anyone can install from our internal Claude marketplace, and now the whole team adds and refines its skills.",
          "Some of those skills outgrew a laptop. Our AWS watchers, which read CloudTrail, WAF logs, flow logs, and more, now run as managed agents. They live in a dedicated monitoring account with strict permissions and reach each environment through cross-account roles, so they can see everything without being able to change it.",
          "Incident response is where the team problem shows up most. Skills and plugins are great for sharing what we know ahead of time, but an incident is about what's happening right now, and several people need to see and change that at once. For now, only the incident lead writes human-facing status and investigation details, in a Google Doc. Responders coordinate tasks in a Google Sheet, because it accepts writes from multiple people through its API. That way, anyone can claim a task or a line of investigation and work in parallel. The pattern is simple: AI does the legwork, and a shared Sheet lets people divide the work.",
          "We used the same pattern for an AI security review of more than 700 repos across most of our acquired platforms. Findings went into a shared Sheet as soon as the scan finished, so engineers could claim fixes for their own codebases right away.",
        ],
      },
      {
        title: 'Taking the platform to the UK',
        body: [
          "Our platform had only ever run in the US. Then we needed it in the UK to meet latency and data residency requirements. This wound up being a great way to fully understand our stack top to bottom, remove assumptions we didn't even know were there, and improve our provisioning process.",
          'I acted as product and project manager, and the work touched almost everything. On the infrastructure side, we updated and consolidated our infrastructure as code so we could stand up a new AWS account and region with networks, databases, buckets, and everything else the platform needed, in under an hour. On the engineering side, there were hard-coded configurations to update, circular dependencies to break, and many services that had never been started from scratch before.',
          'My job was keeping all of that moving in the same direction. I planned the project, broke it into milestones, ran the standups, met with Sales and Customer Success, clarified requirements, and worked through blockers with the team.',
          'After six months of work, the platform is running in the UK and in testing, and our SMS product there is already live and accepting customers.',
        ],
      },
      {
        title: 'Twenty acquisitions in four years',
        body: [
          "Over the last four years, we've acquired more than 20 companies. Each one comes with its own cloud (mostly AWS and Azure, with a bit of GCP), its own way of running applications, and its own team structure and processes.",
          "The work starts before closing. I wrote a standard set of due diligence questions that go to every company, which gives me a baseline. I've filled out plenty of those questionnaires myself, so I've developed a nose for answers that are worth a follow-up conversation with engineers and leaders. I turn what I learn into a risk report for our leadership, which often shapes the terms of the deal or our integration plans.",
          "After closing, the heavy lifting begins. Sometimes the people running a company's infrastructure can move straight into my organization. More often, those engineers wear multiple hats and are critical to their own teams, so pulling them out would hurt more than it helps. For them, I created an Infrastructure Pod: a dotted-line group with shared best practices, tools, and communication channels. Between them, the Pod's engineers have seen almost every way to run infrastructure, so I encourage them to ask questions, discuss openly, and support each other.",
          "One of the hardest parts of M&A and integration is deciding what our tech stack should even be, and what makes sense to migrate or leave as-is. In 2022 we were a fairly uniform, US-based company. Four years later, we run in multiple clouds across several continents, and the product is far more complex.",
          "We standardized on SaaS products that covered everyone's needs, and we're consolidating our cloud on AWS to take advantage of our partnerships, pricing, and experience there. Today, 90% of our platforms are part of our GitHub Enterprise, half are in our Datadog organization, and half run in our shared AWS environments. A new acquisition no longer means a new way of doing everything.",
        ],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    text: "There's nothing at this address. It may have moved, or the link may have a typo.",
  },
};
