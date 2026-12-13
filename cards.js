/*
  ============================================================
  YOUR CARDS  (this is the only file you need to edit)
  ============================================================

  Two things live in this file:
    - ABOUT: your About me and your resume. They hang in the
      skate fitting shop (fittingShop below picks which shop).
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
  ABOUT ME AND RESUME  (the skate fitting shop)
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
    resume           Your resume, in sections. Each section has a heading
                     and a list of items. Add or delete items and whole
                     sections as you like.
                     Anything in [square brackets] shows up as "still to
                     fill in", so replace it, brackets and all, with your
                     real details.
    resumeLink       A link to your resume file, for example a PDF.
                     Leave "" and the button stays hidden.
    resumeLinkLabel  The words on that button.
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
  resume: [
    {
      heading: "Education",
      items: [
        "University of Washington Tacoma",
        "TCSS 490: Special Topics in Computing and Software Systems",
      ],
    },
    {
      heading: "Experience",
      items: [
        "Software Engineer Intern at Outpave, LLC: August 2026 - Present",
        "[One thing you did or learned there]",
      ],
    },
    {
      heading: "Skills & Certificates",
      items: [
        "AWS Certified Cloud Practitioner",
        "Microsoft Certified: Azure Fundamentals",
        "Java, Javascript, AWS, Azure, React",
      ],
    },
    {
      heading: "Figure skating",
      items: [
        "Pre Free Skate",
        "UW Figure Skating Team",
        "[One thing you did or learned there]",
      ],
    },
  ],
  resumeLink: "",
  resumeLinkLabel: "Download my resume (PDF)",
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
    reflection:
      "Skate Lodge is my moonshot: a platform for figure skaters, their coaches and their clubs, grown out of MySkate. It's live, with build phases 1 to 5 of 6 on the site, plus a full redesign and, from phase 6, the skate bench, a music room and a journal for each program. " +
      "For the rinks: twelve rinks around Puget Sound on one page, and every one of them has said yes to Skate Lodge reading its public calendar; " +
      "My ice, which opens on the next seven days of only the rinks and kinds of ice you follow; " +
      "alerts on the phone's lock screen when a session you picked moves (a real one reached my locked iPhone); " +
      "and rink schedules that skaters keep right: a change is made of choices, goes live only when a second skater or a coach confirms it, never shows who made it, " +
      "and reaches everyone who picked that session in their alerts. " +
      "For skating: Jump Lab, which tracks the body in a 60-frame clip on your phone and estimates a jump's turns; a practice log; " +
      "a program planner, where you draw your path on a rink with a finger, place each jump and spin, and line them up with your music; " +
      "a music room that plays your program music with a countdown, marks each element, slows a section down and counts clean run-throughs; " +
      "a journal for each program, where after you skate it you mark how each element went and leave a note for next time, which only you read; " +
      "and blade time: tap New ice session as you step on, and a blade on Home fills with your hours on the ice and turns coral when it's time to sharpen, with a reminder on the lock screen. " +
      "My skates keeps each pair's sharpenings and the boots you've worn, and a skate shops page lists four shops that sharpen figure skates, sorted by your rinks. " +
      "For people: accounts with two-step sign-in, a rink passport stamped by checking in, and XP, levels and badges shown on a kiss and cry scoreboard; " +
      "clubs whose coaches see only what each skater turns on and set homework from a list; friends by exact username, with block and report on every profile; " +
      "a card for each of 124 skills, with a 3-D skater of our own, shown to skaters once a coach checks it. " +
      "The redesign gave every page a new frame and a bottom bar, fifteen colour themes (the newest four, Pixel, Rink lines, Candy and Neon, came from a page of style drawings), a line of encouragement after you save a session, nine app icons to choose from for your Home Screen, and on an iPhone, a guide to adding Skate Lodge to the Home Screen, which lock-screen alerts need. " +
      "Signed in, what you make is kept in your account, not only on the phone, so a lost phone loses nothing. " +
      "Sign-ups are by invite while I test, so the rinks, Jump Lab, the practice log and the planner work without an account. " +
      "On clips I filmed from the stands (other skaters, so numbers only), Jump Lab found the body in 99% of frames and ran at 56 ms a frame on my iPhone; its turn counts aren't checked against known answers yet. " +
      "I ran a bug hunt with a second set of eyes on it: 153 bugs fixed, each with a test, and 739 tests now run on every change. " +
      "Every feature that touches accounts, sharing or where people are gets a separate security review before it goes live. " +
      "The one for schedules found that \"N skaters picked this\" could show that a single skater, maybe a teen, would be at a rink, " +
      "so counts now include only adults who choose to be counted, and show from 3. " +
      "The one for keeping records in accounts found that on a shared phone, one skater's recent change could overwrite another's records, so each phone's change times now belong to one account. " +
      "The one for skate shops found that a coach anywhere, or three skaters stamped at any rink, could hide any shop, so a report now counts only at that shop's own rink. " +
      "The one for Download everything found it gave the exact time another skater had suggested or confirmed a shop, so what others did is now a day only. " +
      "I learned that a number can give a person away as surely as a name, that syncing is mostly deciding, fairly, whose copy wins, " +
      "and that a rink's yes isn't always the whole answer: Kraken's rink said yes, but the company that owns its website and the booking company that runs its calendar each ask for written consent, " +
      "so I'm asking them in writing instead of working around it. " +
      "How phase 6 went, the week after the show: part of it is done. Built and live: the music room, the skate bench in full (sharpenings, hollow, heat-moulding, fit notes, hours and the reminder), aches and rest, punch cards and passes, timed warm-ups and cool-downs, session history with all its stats (start and end times only you see, and blade time added from the session timer), a week sheet that celebrates each week in one of four scenes in turn (a podium, lantern night on your pond, a burst of ribbons, a rink scoreboard) and stays kind on a light week, a season sheet at the end of each skater's season, a journal for each program, four more colour themes, the Home Screen guide, and the rink map. " +
      "The rink map took seven rounds of drawings before I approved one (rings of little rinks around yours, in Night ice). It is built, reviewed twice for safety, and live but switched off until I've tried it at a real rink with a friend. " +
      "The review found that a web page can't prove where a phone is: someone could pretend to be at a rink. The server now checks the location once and keeps nothing, with daily limits, and I chose to keep it to approved friends only for now, with \"share with everyone\" switched off until there's a stronger check. " +
      "The page reader turns a rink's schedule page into sessions. Its list of allowed sites starts empty, and a rink joins only after its terms are read and it says yes. The Kraken Community Iceplex said yes in writing, so its public skate and freestyle times are now live: plain code reads the text of its pages, and a GitHub job opens its full calendars a few times a day the way a visitor would, so our server never runs a browser. It passed two security reviews, and I checked it on a simulated iPhone. " +
      "Late in the week I decided that a skater's records belong in the database, not on the phone alone, so every new piece saves to the account. " +
      "The gate before coaches and clubs I know get invites is half done. The plan for a bad day is written, alerts for spikes reach my phone, and logs are cleared after 30 days, each with its own security review. Still to do: trying a real restore, someone else checking the privacy page, and a real sender for sign-in emails. " +
      "So that trial waits until the gate holds, and sign-ups stay by invite. " +
      "Next: the gate first, then sending a jump clip to your own coach, and turning the rink map on. The plan and every change are on GitHub at github.com/iiSurf/Skate-Lodge.",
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
