/*
  ============================================================
  YOUR CARDS  (this is the only file you need to edit)
  ============================================================

  Two things live in this file:
    - ABOUT: your About me, your resume and the contact postcard.
      They hang in the skate fitting shop (fittingShop below
      picks which shop).
    - ARTIFACTS: your six artifact cards, one shop each.

  To hand in an artifact:

    1. Find its block in ARTIFACTS (number: 2, number: 3, ...).
    2. Change  status: "idea"  to  status: "done".
    3. Fill in  title,  link,  and  reflection.
    4. Save, push to GitHub, and submit the same site link on Canvas.

  Tip: keep the quote marks and the comma at the end of each line.
  If the page goes blank after an edit, a missing quote or comma is
  almost always the reason.
*/

/*
  ------------------------------------------------------------
  ABOUT ME, RESUME AND CONTACT  (the skate fitting shop)
  ------------------------------------------------------------

  Fields:
    fittingShop      Which shop becomes the skate fitting shop.
                       1 to 6   = that artifact's shop. Its artifact card
                                  stays inside too, on its own tab.
                       "extra"  = a sixth shop of its own at the start of
                                  the street (0 does the same). All six
                                  artifact shops then stay as they are.
    shopName         The words on the shop's sign. Short is best.
    greeting         The big hello at the top of the board.
    about            A few sentences about you.
    traits           The little tiles under your About text.
    keeperSays       What the shopkeeper says in the speech bubble.

    resumeName       The name at the top of the printed resume (and the PDF).
    resumeRole       The heading at the top of the resume.
    resumeSummary    The line under it.
    resumeLinks      Links at the top, for example your GitHub. Write them
                     in full, with https://. Your LinkedIn joins them by
                     itself, from contactLink below.
    resume           Your resume, in sections. Each section has a heading
                     and a list of items. Add or delete items and whole
                     sections as you like. An item is one of these:
                       "Just some words"
                       { label: "Languages", text: "Java, Python" }
                       { title: "A job or a project", place: "Where",
                         dates: "When", text: "A sentence about it",
                         points: ["A bullet", "Another bullet"],
                         links: ["https://..."] }
                     Leave out any part you don't need. A big job can have
                     its bullets in groups instead of points:
                         groups: [{ name: "Part one", points: ["..."] }]
                     Anything in [square brackets] shows up as "still to
                     fill in", so replace it, brackets and all, with your
                     real details.
    resumeLink       A link to a resume file of your own, for example a PDF.
                     Leave "" and the button prints this resume, or saves it
                     as a PDF, so there is no second copy to keep up to date.
    resumeLinkLabel  The words on that button when resumeLink is filled in.

    contactLink      Where people can write to you: your LinkedIn address, for
                     example "https://www.linkedin.com/in/your-name". It turns
                     on the Contact tab, where a postcard shows it, and goes at
                     the top of the resume too. Leave "" and all of that stays
                     hidden.
                     Don't put an email address or a phone number anywhere in
                     this file: anyone can read it.
    contactLinkLabel The words on the postcard's button.
    contactTitle     The heading on the postcard.
    contactText      What the postcard says.
*/

window.ABOUT = {
  fittingShop: 1,
  shopName: "Skate Fitting",
  greeting: "Hi, I'm nick",
  about:
    "I love figure skating, ask me about how to join the UW Figure Skating Team. " +
    "This quarter I'm making six projects, and each one gets its own little shop in the village by the lake.",
  traits: ["Hardworking", "Not afraid to fail", "Attentive"],
  keeperSays: "Welcome in! Let's find you the perfect fit.",

  resumeName: "Nick",
  resumeRole: "Software Engineer",
  resumeSummary: "B.S. in Computer Science, University of Washington Tacoma. Expected June 2027.",
  resumeLinks: ["https://github.com/iiSurf"],
  resume: [
    {
      heading: "Experience",
      items: [
        {
          title: "Software Engineer Intern",
          place: "Outpave, LLC, remote",
          dates: "Aug 2026 – Nov 2026",
          text:
            "Built a Terraform sandbox of a spend management platform. It became the basis for the production Terraform, " +
            "so the company can onboard new clients with little manual setup.",
          groups: [
            {
              name: "Cloud platform: AWS, Terraform, Docker",
              points: [
                "Deployed three containerized services to AWS with Terraform: ECS Fargate tasks behind Application Load Balancers, a React frontend on S3 and CloudFront, and ElastiCache (Valkey) for caching and a BullMQ job queue.",
                "Built a GitHub Actions CI/CD pipeline that rebuilds only changed Docker images, pushes them to ECR, and runs terraform apply when a PR is merged, using OIDC instead of stored AWS keys and Doppler for config and secrets.",
                "Went beyond an HTTP-only tutorial to add HTTPS and a custom domain for every service, with ACM certificates validated through Cloudflare DNS and a Cloudflare API token, all in Terraform.",
                "Adopted CloudWatch to monitor the AWS services, which made deployment issues much easier to diagnose, and rehearsed a full destroy and rebuild of the environment.",
              ],
            },
            {
              name: "Accounting integration sandbox: EC2, Acumatica, Apideck",
              points: [
                "Stood up a Windows Server EC2 sandbox running Acumatica ERP and QuickBooks Desktop, reachable only through Systems Manager Fleet Manager single sign-on, and right-sized it to cut its hourly cost by more than a third.",
                "Made the sandbox rebuildable with Terraform: new VMs launch from the newest saved AMI with all software preinstalled, and AMI copies are kept in a versioned, delete-protected S3 bucket.",
                "Integrated Acumatica with the Apideck unified accounting API over OAuth 2.0 and a Cloudflare tunnel, and built a TypeScript/Express endpoint that returns Acumatica customers through Apideck.",
                "Traced and fixed 502, 401 and 500 errors across IIS, Apideck and Acumatica (a site path, mismatched app keys and an API endpoint version), and documented every step in a team runbook.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Projects",
      items: [
        {
          title: "Skate Lodge",
          dates: "Nov 2026 – Present",
          links: ["https://skate-lodge.vercel.app", "https://github.com/iiSurf/Skate-Lodge"],
          points: [
            "Built a full-stack web app for Puget Sound skaters and UW Figure Skating on Vercel and Supabase Postgres.",
            "Secured multi-user data with row-level security on every table, two-step sign-in, rate limits and a strict CSP.",
            "Combined rink schedules from Google Calendar and rink sites, with permission, through a GitHub Actions cron job.",
            "Covered the app with 1,500+ Node tests and 90 SQL test suites in CI, plus bug and security audits by AI agents.",
          ],
        },
        {
          title: "AI Agentic Seattle World Cup Concierge",
          dates: "Jun 2026",
          links: ["https://github.com/iiSurf/aiAgenticHelper"],
          points: [
            "Built a conversational AI agent on Azure AI Foundry (gpt-4.1-mini) with a constrained system prompt and a web search tool, giving real-time World Cup 2026 match, venue and transit answers past its training cutoff.",
            "Developed a Python Flask backend on the OpenAI Responses API that keeps only the last 3 exchanges of history, preserving context while capping token growth and cost.",
            "Hardened the chat UI against XSS and prompt injection with bleach sanitization of rendered markdown, server-side input length limits and safe external links.",
          ],
        },
        {
          title: "Java Craps Casino Game",
          dates: "Dec 2025",
          links: ["https://github.com/iiSurf/javaCrapsGame"],
          points: [
            "Built a desktop Craps game in Java Swing with OOP, keeping the betting rules separate from the UI for testability.",
          ],
        },
      ],
    },
    {
      heading: "Skills",
      items: [
        { label: "Languages", text: "TypeScript, JavaScript, Python, Java, SQL, C, HTML/CSS, Bash" },
        { label: "Cloud and DevOps", text: "AWS (ECS Fargate, EC2, S3, CloudFront, CloudWatch, IAM), Terraform, Docker, GitHub Actions, Azure (AI Foundry), Cloudflare, Doppler, Vercel" },
        { label: "Frameworks and APIs", text: "Node.js, Express, React, Flask, REST, OAuth 2.0, OpenAI Responses API, MediaPipe" },
        { label: "Databases and tools", text: "PostgreSQL (Supabase), MongoDB, SQL Server, Valkey (Redis compatible), Git/GitHub, Postman" },
        { label: "Practices", text: "Object-oriented design, CI/CD, infrastructure as code, unit testing (JUnit), Agile/Scrum, prompt engineering" },
      ],
    },
    {
      heading: "Education and certifications",
      items: [
        {
          title: "University of Washington Tacoma",
          place: "B.S. in Computer Science",
          dates: "Expected Jun 2027",
          text: "Relevant coursework: Data Structures, Algorithms, Object-Oriented Programming, Discrete Mathematics.",
        },
        { title: "Software Engineering Bootcamp Certificate", place: "Per Scholas, Seattle, WA", dates: "Apr 2024 – Aug 2024" },
        "AWS Certified Cloud Practitioner",
        "Microsoft Certified: Azure Fundamentals",
      ],
    },
    {
      heading: "Activities",
      items: [
        {
          title: "Puget Sound Programming Competition (UW)",
          place: "Solved 5 of 8 algorithm problems in 4 hours, team of 3",
          dates: "May 2026",
        },
        {
          title: "Seattle Open Source AI Agent Hackathon (Microsoft)",
          place: "Python LLM resume tailor, 6-hour build, team of 4",
          dates: "Sep 2024",
        },
        { title: "UW Figure Skating Team", place: "Pre Free Skate level" },
      ],
    },
  ],
  resumeLink: "",
  resumeLinkLabel: "Download my resume (PDF)",

  contactLink: "https://www.linkedin.com/in/nick-hsd",
  contactLinkLabel: "Open my LinkedIn",
  contactTitle: "Write to me on LinkedIn",
  contactText: "Hiring, working on something, or want to join the UW Figure Skating Team? Message me or send an invite, and I'll reply.",
};

/*
  ------------------------------------------------------------
  ARTIFACT CARDS
  ------------------------------------------------------------

  Fields:
    number      Artifact number (1 to 6). Don't change these.
    status      "done" for a finished artifact, "idea" for a placeholder.
    title       The card's heading.
    shopName    Optional. The words on the shop's sign. A finished artifact shows
                its title there anyway; an idea shows "ARTIFACT 5" unless you
                give it a shopName.
    link        Where the artifact lives (a URL). Leave "" if there isn't one yet.
    linkLabel   The words on the link button.
    reflection  A few sentences on how it went and what you learned.
                For an idea card, this is where your idea goes.
    art         Which little concept picture to show:
                "mountain", "tracker", "coach", "language", "calendar", "lodge", or "chip".
                Three of them also change the room inside the shop: "coach" is the
                coaches' room, "language" the snowboard shop, and "lodge" the lodge lobby.
*/

window.ARTIFACTS = [
  {
    number: 1,
    status: "done",
    title: "My Portfolio",
    link: "./",
    linkLabel: "You're looking at it",
    reflection:
      "This website, built with Claude Code as a static page (HTML, CSS and JavaScript, no server). " +
      "I went through a snow globe version and a castle version before deciding to start over completely. " +
      "This time I gathered reference pictures for the feeling I wanted: full and vibrant, layered like paper art, " +
      "with glowing details and cozy shops, set by a mountain lake like Lake Louise. " +
      "I learned that showing examples of a style works much better than describing it in words. " +
      "Every change is in LOG.md.",
    art: "mountain",
  },
  {
    number: 2,
    status: "done",
    title: "MySkate",
    link: "https://iisurf.github.io/MySkate/",
    linkLabel: "Open MySkate",
    reflection:
      "A figure skating practice tracker I will actually use. I plan a session before I skate, log it from my phone at the rink " +
      "(a clock that only counts my time on ice, a one to five star rating, and a landed or missed counter for jumps), " +
      "and watch my level, my streak and my blade life build. The newest part is a competition planner: I lay a program out on a diagram of the rink, " +
      "set each element to the music, plan the day, and record how it went on a scoreboard. " +
      "Everything stays on my own device, so there is no server and no account. " +
      "I built it with Claude Code in small steps, and the look took the most tries: after one redesign did not fit, " +
      "I asked for rough drafts first, and after testing it at the rink I chose a calmer, easier-to-read look from a second round. " +
      "I learned that drafts beat descriptions, and that tests catch bugs I would never spot. " +
      "Every change is in the repo's LOG.md.",
    art: "tracker",
  },
  {
    number: 3,
    status: "done",
    title: "MySkate Coach",
    link: "https://iisurf.github.io/MySkate-Coach/",
    linkLabel: "Open the app",
    reflection:
      "A practice coach with AI inside it, for my skating tracker. In the app I pick my MySkate backup, my ice time and the day, " +
      "and Claude reads my log and plans the session: the skills, the minutes for each, and why. " +
      "Plain code checks every part before I see it (real skills from my list, minutes that fill my ice time, " +
      "and reasons whose numbers come from my own log), gives Claude one retry with the list of problems, " +
      "and shows MySkate's own suggestion if the plan still fails. The app shows each step as it happens. " +
      "Claude runs on my Mac through Claude Code with my school sign-in, never a paid API key, " +
      "so the link opens a demo that plays back real recorded runs. " +
      "I learned that giving the AI one small job that code can check makes it easy to tell whether a mistake was the model's or mine. " +
      "Every change is in the repo's LOG.md.",
    art: "coach",
  },
  {
    number: 4,
    status: "done",
    title: "Articulate",
    link: "https://iisurf.github.io/articulate/",
    linkLabel: "Open the app",
    reflection:
      "A pronunciation app, built with a teammate for a friend who grew up speaking Ukrainian and wants to sound closer to an American accent. " +
      "They add their own words and practice three ways: Read (silent puzzles for the bus), Listen (hear a word, pick which one it was), or Speak, where each part of the word turns green, yellow, orange, or red. " +
      "When a part isn't green, a tip starts from a Ukrainian sound they already know. " +
      "A Progress tab ranks their words (best, needs work, most improved) and starts a five-word round on the sound they miss most. " +
      "A free speech model runs inside the browser, so recordings never leave the phone. A window explains its 355 MB download first. " +
      "Two people and two Claude Code agents shared one repo, so we wrote a plan first: who owns which files, and our own branches and logs. " +
      "Before building the colors I tested the model on 61 word pairs: it caught 89% of swapped sounds, and the weak spots show as \"not sure\". " +
      "I learned that a written plan and clear file ownership let two agents work in one codebase without overwriting each other. " +
      "Still to do: my friend hasn't tried it yet, so a Ukrainian speaker needs to check the tips, and it needs testing on a real phone. " +
      "Every change is in the repo's LOG files.",
    art: "language",
  },
  {
    number: 5,
    status: "done",
    title: "Skate Lodge",
    shopName: "Skate Lodge",
    link: "https://skate-lodge.vercel.app/",
    linkLabel: "Open Skate Lodge",
    link2: "media/skate-lodge-demo.mp4",
    link2Label: "Watch the 2-minute video",
    reflection:
      "Skate Lodge is my moonshot: a platform for figure skaters, their coaches and their clubs, grown out of MySkate, and live on the web for iPhone. " +
      "For the rink: twelve Puget Sound rinks' schedules on one page, alerts when a session you picked moves, and schedules skaters keep right together. " +
      "For skating: Jump Lab estimates a jump's turns from a 60-frame clip, and you can send it to your own coach, who draws on a frame and adds cues. " +
      "Also a practice log, a program planner, a music room, a journal, blade time, warm-ups, session history and a week sheet that celebrates each week. " +
      "For people: accounts with two-step sign-in, clubs, friends, XP and a rink passport. New skaters get a short first-day setup. " +
      "Everything that touches accounts, sharing or where people are gets its own security review, and a second set of eyes ran two bug hunts. " +
      "980 tests run on every change. " +
      "I learned that a number can give a person away as surely as a name, and that a rink's yes in writing comes before reading its schedule. " +
      "Next: invites for coaches and clubs I know, and the rink map at a real rink. Every change is on GitHub at github.com/iiSurf/Skate-Lodge.",
    art: "lodge",
  },
  {
    number: 6,
    status: "done",
    title: "Control Flow Chronicles",
    shopName: "Will It Assemble?",
    link: "https://iisurf.github.io/ControlFlowChronicles/",
    linkLabel: "Play the game",
    reflection:
      "Will It Assemble? is a learning game for my computer systems class: you learn by doing things, not by reading. " +
      "In nineteen parts it covers x86 assembly, the memory hierarchy, caches, virtual memory and the Y86-64 processor. " +
      "Most lessons are small games and toys: a stack to push and pop, a DRAM chip to read, a cache to fill block by block, a be-the-MMU game, " +
      "a be-the-assembler bench that turns Y86-64 instructions into bytes, and a step-through run of a loop. " +
      "Bigger problems break into guided steps that fill in as you answer. Every part ends with a Class Practice level that works through that week's in-class worksheet, " +
      "and has a one-page cheat sheet for exam review. Eight shuffled review mixes pick new questions on every replay, " +
      "and a Lab works out any instruction, operand or flag step by step. " +
      "It is one HTML file with no build step, so it runs on GitHub Pages. " +
      "I added parts as the class reached them, from October 17 to November 29, and about half of my commits went back to rebuild a lesson that was hard to follow. " +
      "I learned that a lesson isn't finished when its answers are right, only when it is easy to learn from. " +
      "The code and the list of all nineteen parts are on GitHub at github.com/iiSurf/ControlFlowChronicles.",
    art: "chip",
  },
];
