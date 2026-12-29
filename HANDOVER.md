# Handover: the Ready to Tell website

**New to this? Open [START-HERE.md](START-HERE.md) first.** It covers setup, which Claude model and effort to pick, and what to paste.

**Grant: give this file to your Claude and say: "Read this, DESIGN.md and docs/site-plan.md. Then help me build the first page as a hidden Squarespace page."**
Everything below is written so your Claude can pick up where Adam's left off.

## What this covers

The whole site, not only the home page.

| File | What it gives you |
|---|---|
| `DESIGN.md` | The design guideline: colors, type, pictures, words, motion, and a checklist for each new page or animation |
| `docs/site-plan.md` | Every page on rd2tell.com, the sections it needs, what to carry over, and what to ask Grant |
| `docs/squarespace-setup.md` | How to put it on Squarespace, step by step |
| `preview/` | Seventeen working pages that show the layouts, with Grant's own wording |
| `animations/rtt.js` | The motion |

**Suggested order:** a small hidden test page, About Grant, Workshops, Home, then Speaking, Partner, Resources and Messiah?, then the rest. The home page is the hardest, so it isn't first. The live *Messiah?* page already works, so don't rush a new one for the January 1, 2027 launch.

If your Claude can't open this repo, add `HANDOVER.md`, `DESIGN.md` and `docs/site-plan.md` to a Claude Project so it reads them in every chat.

## The idea

The site moves from *informing* people to *drawing them in*. A visitor walks up a path to a church, meets Dave, follows a blue line through the workshop, hears from Grant, and picks a door. The detailed information sits behind those doors, once they're interested.

## How it's split

| Squarespace (Grant edits it any time) | This repo (Claude edits it) |
|---|---|
| All wording and headlines | How things move |
| Buttons and where they go | The church walk pictures |
| Photos, book covers, videos | The blue line, 3D books, doors |
| Page order, colors, fonts | Timing and speed |

The code finds a Squarespace section by its **anchor link** name. Name a section `books` and the cover images in it become 3D books. Remove the name and it's a normal section again. If the code is ever removed, every page still works, just without the motion.

This makes the site **easier** to edit than it is today. When we checked on December 22, 2026, 17 of the 24 pages outside the blog used code blocks, and 15 of those had no regular text block. Moving a page to this setup puts its words back into normal Squarespace text.

## The section names

| Anchor link | Put these blocks in the section | What visitors see |
|---|---|---|
| `walk-1`, `walk-2`, `walk-3` | A text block on the **left** side, plus a button if you want one. Keep the three sections next to each other, first on the page. | They walk up the path, the blue line reaches the church, the doors open. Each section's words fade in and out. |
| `film` | One Video block (or an image) with text beside it | The film tilts up and grows into place. It plays on the page and never opens another tab |
| `blue-line` | Photos and text, alternating left and right. Any number of photos. | A blue line draws itself from photo to photo |
| `books` | One Image block per cover. Link each image to its Amazon page. | Covers start as a stack of spines, then turn to face you |
| `results` | A text block where the number is on its own line, like `96%` | The number counts up and a bar fills under it |
| `hero` | Heading, a line of text and buttons, at the top of an inside page | Words settle in and a blue line sweeps under them |
| `steps` | One text block per step, each starting with a Heading 3 | Numbered steps joined by the blue line |
| `cards` | One text block per card, each starting with a Heading 3. Add one link to make the whole card clickable. | Cards rise in turn |
| `quotes` | One text block per quote, with no heading | Quotes settle like notes on a table |
| `logos` | One Image block per logo, on white | Logos fade in one after another |
| `doors` | One text block per door: a linked heading and a short line under it | Each one swings open like a door, and the whole door is clickable |
| `rise` | Anything | The blocks glide up gently. Good for the other pages. |

Need one twice on a page? Add a number: `rise-1`, `rise-2`.

**Book spines** take their color from the cover and their title from the image's alt text. Write alt text like `The Blue Line book cover`.

**A new book** needs no code. Add an Image block with the cover to the `books` section. *Messiah?* is in the preview. The cover on the live page is small (400 by 604 pixels), so the preview uses a sharpened copy. Use Grant's original file on the real site. The photos of Grant and the revival tent in the preview are small copies too, so they're shown small on purpose. Use the originals. The headshot on rd2tell.com is a screenshot 586 pixels wide, so ask Grant for the photographer's file.

## What's in the repo

```
animations/rtt.js        all of the motion, with settings at the top
animations/walk/wide     70 pictures of the church walk, for computers (3.0 MB)
animations/walk/phone    36 taller pictures, for phones (0.9 MB)
preview/                 seventeen stand-in pages, for checking the motion
preview/images           sample photos, church logos and the real book covers
DESIGN.md                the design guideline
docs/site-plan.md        every page and how to build it
docs/squarespace-setup.md
docs/make-a-film.md
docs/versions.md         how to back up, and how to go back
tools/version.sh         numbers each version (GitHub runs it)
tools/check.mjs          checks the work against DESIGN.md
START-HERE.md            Grant's setup guide, with model and effort
CLAUDE.md                rules Claude follows in this repo
```

The first preview loaded about 12 MB of pictures. This version loads 3 MB on a computer and under 1 MB on a phone.

## Common changes

| Grant says | Claude does |
|---|---|
| "Change the headline" | Nothing here. It's a text block in Squarespace. |
| "Add a page" | Follow "Checklist: adding a page" in `DESIGN.md` |
| "The walk is too long" | Lower `screensPerSection` in `SETTINGS.walk` |
| "The books turn too slowly" | Lower `screens` in `SETTINGS.books` |
| "Make the blue line thicker" | Raise `width` in `SETTINGS.blueLine` |
| "Lose the line at the top of the window" | Set `progressBar` to `false` |
| "I want a new kind of motion" | Follow "Checklist: adding an animation" in `DESIGN.md` |

## Working together

- `main` is the working copy. `live` is what the website runs.
- Start by pulling the latest. Finish by pushing, with a plain sentence about what changed.
- For anything bigger than a setting, use a branch and a pull request so the other person can look first.
- To publish: check the preview, then merge `main` into `live`.
- Every publish gets a version number by itself: [Releases](https://github.com/ClanChief86/ready-to-tell-site/releases).
- To undo: run [Go back to a version](https://github.com/ClanChief86/ready-to-tell-site/actions/workflows/go-back.yml) and type the number. Steps, and how to back up Squarespace, are in `docs/versions.md`.

**See the preview:** https://clanchief86.github.io/ready-to-tell-site/preview/index.html

That address shows the `live` version. To see changes that aren't published yet, download the repo, run `python3 -m http.server` in its main folder, and open `localhost:8000/preview/`. Claude Code can do this for you.

## What has been tested

- All seventeen preview pages at computer and phone sizes in Chrome. The home page at tablet size too. Reduced motion on all seventeen.
- All twelve motions on Home and Workshops, rebuilt out of real Squarespace blocks copied from rd2tell.com's own pages, with the site's own fonts and styling, at computer and phone sizes (December 29, 2026). It ran in a throwaway browser. Nothing was saved to the site.

## What still needs checking on the hidden page

- A real iPhone and a real Android phone
- All three films uploaded to real Squarespace Video blocks (Meet Dave and God Gave You a Story on Home, the film for pastors on Workshops): play button shows, plays on the page, no new tab
- The same sections built by hand in the Squarespace editor. The test above copied Squarespace's blocks but didn't use the editor.
- How the page feels to edit. The motion turns itself off inside the editor, so you should see a plain page there.

## Already in Grant's Squarespace

The site already runs a Google Ads tag, a quiz fix, a welcome pop-up and site-wide styling. Read "What's already in Grant's Squarespace" in `docs/squarespace-setup.md` before touching any code box. Add to it. Never replace it.

## Before it can go live

1. **The public link is on** (December 23, 2026). The repo is public, so never put anything private in it.
2. **Grant builds the hidden pages and approves them.**
3. **All three films are uploaded to Squarespace** and play on the page: Meet Dave and God Gave You a Story on Home, the film for pastors at the top of Workshops. The steps are in the setup guide.
4. **Grant decides whether the welcome pop-up stays off the new home page.** It would cover the church walk.
5. **Meet Dave and the film for pastors get Grant's own voice.** Their narrator now is an AI stand-in. God Gave You a Story already has his voice.
