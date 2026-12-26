# My Portfolio

- Live Website here [my Portfolio](https://iisurf.github.io/Portfolio/).


My portfolio for this quarter: a paper-cut frozen lake where figure skaters practice their axel jumps under glowing lanterns, and a village with one cozy shop for each of my six artifacts.
The first shop is a skate fitting shop, with a wall of figure skates, stacked boot boxes, blades and cute soft guards, where you can meet me and read or print my resume.
It's a static site (HTML, CSS, JavaScript), so it runs on GitHub Pages with no setup.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page, including the paper-cut lake scene and the village |
| `cards.js` | **My About me, my resume, my LinkedIn address and the six artifact cards. Edit this file to hand in an artifact or update my resume.** |
| `style.css` | Colors, fonts and layout |
| `script.js` | The figure skaters and their axel practice, skate tracings, snow, hidden secrets, music bell, the shops, the shop interiors (shopkeeper and menu board), and the skate fitting shop with my resume and the LinkedIn postcard |
| `LOG.md` | Build log: what I asked for and what changed |

## Filling in a card

Open `cards.js`, find the card's block, and change:

```js
status: "done",
title: "My skating tracker",
link: "https://example.com/my-tracker",
linkLabel: "Open the tracker",
reflection: "A few sentences on how it went and what I learned.",
```

Then add an entry to `LOG.md`, push to GitHub, and submit the same site link on Canvas.

## My About me and resume

They live at the top of `cards.js`, in the `window.ABOUT` block, and show up in the skate fitting shop (the "About" and "Resume" links at the top of the page go straight there).

- `greeting`, `about` and `traits` are the hello, the few sentences about me and the little tiles under them.
- `resumeName`, `resumeRole`, `resumeSummary` and `resumeLinks` are the top of the resume. The name only shows on the printed one. My LinkedIn address goes next to the links by itself (see the postcard below).
- `resume` is a list of sections, each with a `heading` and a list of `items`. An item can be a few words, a label with words after it, or a job or project with its own bullets:

  ```js
  { heading: "Skills", items: [{ label: "Languages", text: "Java, Python" }] },
  {
    heading: "Projects",
    items: [
      "Just a few words",
      {
        title: "My next project",
        place: "Where it was",
        dates: "Jan 2027 – Present",
        text: "A sentence about it.",
        points: ["One bullet", "Another bullet"],
        links: ["https://example.com"],
      },
    ],
  },
  ```

  I leave out any part I don't need, and I can add or delete items and whole sections. Anything in `[square brackets]` shows up with a dashed "fill me in" box, so I can see what's left. When I fill one in, I replace the whole thing, brackets too.
- The "Print or save as PDF" button turns the same words into a one-page resume, so there's no second copy to keep up to date. After a big edit I print it once, to check that it still fits on one page.
- `resumeLink` is for a resume file of my own, for example a PDF, if I'd rather hand out that one. While it's `""` the button prints. Once I put a link in, the button opens that file instead, with the words from `resumeLinkLabel`.
- `keeperSays` is what the shopkeeper says in the speech bubble, and `shopName` is the sign over the door.

Anyone can read this site and its files, so my email address, phone number and home address stay out of `cards.js`. The same goes for a resume file I link to.

## The LinkedIn postcard

The Contact tab in the skate fitting shop is a postcard with my LinkedIn address on it. People can write to me there, and my email address is never on the site.

- `contactLink` is the address, and `cards.js` is the only place it's written. It shows on the postcard, at the top of the resume and on the printed resume. While it's `""`, the Contact tab and the "Contact me" button stay hidden.
- `contactTitle` is the heading, `contactText` is what the postcard says, and `contactLinkLabel` is the words on the button.

## Which shop is the skate fitting shop

`fittingShop` in `cards.js` decides:

- `fittingShop: 1` (how it is now) turns Artifact 1's shop into the skate fitting shop. Artifact 1's card is still inside, on its own tab next to About me and Resume. Any other artifact number works the same way.
- `fittingShop: "extra"` (or `0`) gives the skate fitting shop its own seventh shop at the start of the street, and all six artifact shops go back to normal.

## Linking to one shop

Add `#artifact-` and the number to the site link, for example `https://<your-username>.github.io/<repository-name>/#artifact-2`.
Add `#about` to open the skate fitting shop: `https://<your-username>.github.io/<repository-name>/#about`.
Add `#resume` to open it on my resume, which is the link to send a recruiter, or `#contact` to open it on the postcard.
