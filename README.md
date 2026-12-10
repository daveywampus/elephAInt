# The ElephAInt in the Room

A portfolio of my doctoral work in the EdD program in Teaching, Learning and Teacher Education at the University of Nebraska–Lincoln, a Carnegie Project on the Education Doctorate (CPED) program. It's also my final portfolio for **TEAC 960: From Chatbots to Agents** with Dr. Justin Olmanson (Fall 2026).

**Visit the site:** https://daveywampus.github.io/elephaint

## What's here

My research centers on ethical AI integration and instructional design in scholastic journalism, and on what happens when a school district has no clear AI policy.

The home page is a CRT TV in a late-'90s bedroom. Each channel opens a different room:

| Channel | What it holds |
|---|---|
| Comps strands (console) | My roadmap to candidacy, Strands A–D, as game cartridges |
| TEAC 960 portfolio (handheld) | My Gems, two apps (Ice Ice Maybe and Tiger Tale Tracker) and two games for student journalists |
| The Greenhouse (plant) | My TEAC 960 AI log. The leaves are what AI helped me make. The roots are what I understand myself. |
| 10(D) 8(Re) (elephant toy) | The learning-technology design framework I'm a co-author on, plus my 18-stage walkthrough of building Ice Ice Maybe |
| Behind the scenes (VHS) | The build timeline, the sprite saga and my remake quest log |
| About, Writing & media, Miyu & Watts | Who I am, what's coming and my two cats |
| The dragon and spellbooks (floor) | The Scrolls of Articles: readings that mattered, with my reflections |
| The woodgrain console (floor) | The Game Den: five tiny D&D-themed games |

The strands:

- **Strand A:** Problem of practice
- **Strand B:** Literature review
- **Strand C:** Inquiry strategy
- **Strand D:** Meaningful solutions *(in progress)*

## About me

I'm David M. Stevens, a high school journalism adviser at Fremont High School in Nebraska. I'm in my fourteenth year of teaching, and my students publish Tiger's Eye News out of room B129.

## How this site was made (AI-use statement)

My research is about honest AI disclosure, so this site should disclose how it was made.

- **Design and direction:** I designed and directed the site and had the final say on every word.
- **Code:** Claude (Anthropic) wrote the HTML, CSS and JavaScript.
- **Strands:** All writing in the strands is my own. Each strand includes its own AI-use statement.
- **Sprites of me, Watts and Miyu:** I didn't draw these. I found examples of the style I wanted and went back and forth with ChatGPT until it made sprite sets that felt like us. Claude cleaned them up and animated them.
- **Props, icons, games and room décor:** drawn by Claude as pixel art.
- **Other writing:** My answers on the 10(D) 8(Re) page and my reading reflections are my own words. The parts marked "with Claude" are where we built on my ideas together.
- **What's next:** I'm remaking the art by hand during my comps exam era and documenting how I do it, with Claude as a tutor. Progress is tracked on Tape 3 of the Behind the Scenes page.

## Running it

It's a static site with no build step. GitHub Pages serves it from the `main` branch, root folder. To preview it locally:

```
python3 -m http.server
```

Then visit `http://localhost:8000`.

## Files

```
index.html          the whole site (every channel lives in this one page)
strands.json        Strand A–D essays
greenhouse.json     AI log entries (the Greenhouse)
data/               snapshots of my 10(D) 8(Re) answers, reading reflections and remake progress
cub/                Ice Ice Maybe app
tiger/              Tiger Tale Tracker app
games/              Fact or Glitch?, Roll for Integrity and the five Game Den games
img/                sprites, props and photos
```

The working version lives as a Claude artifact, where I can edit the Greenhouse, my answers and the quest log right on the page. This repository is a snapshot of it, so those sections are read-only here and update when I re-export.

## Rights

© 2026 David M. Stevens. Please ask before reusing the writing, photos or sprites. Sources for the facts in Ice Ice Maybe and Fact or Glitch? are linked inside each app.
