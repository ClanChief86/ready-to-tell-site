# Handover: Ready to Tell website animations

**Grant: give this file to your Claude and say, "Read this, then help me put it on a hidden Squarespace page."**
Everything below is written so your Claude can pick up where Adam's left off.

## The idea

The site moves from *informing* people to *drawing them in*. A visitor walks up a path to a church, meets Dave, follows a blue line through the workshop, and picks a door. The detailed information sits behind those doors, once they're interested.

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
| `film` | One Video block (or an image) with text beside it | The film tilts up and grows into place |
| `blue-line` | Photos and text, alternating left and right. Any number of photos. | A blue line draws itself from photo to photo |
| `books` | One Image block per cover. Link each image to its Amazon page. | Covers start as a stack of spines, then turn to face you |
| `results` | A text block where the number is on its own line, like `96%` | The number counts up and a bar fills under it |
| `doors` | One text block per door: a linked heading and a short line under it | Each one swings open like a door, and the whole door is clickable |
| `rise` | Anything | The blocks glide up gently. Good for the other pages. |

Need one twice on a page? Add a number: `rise-1`, `rise-2`.

**Book spines** take their color from the cover and their title from the image's alt text. Write alt text like `The Blue Line book cover`.

**A new book** needs no code. Add an Image block with the cover to the `books` section. *Messiah* isn't in the preview because its cover wasn't on the Resources page.

## What's in the repo

```
animations/rtt.js        all of the motion, with settings at the top
animations/walk/wide     70 pictures of the church walk, for computers (3.0 MB)
animations/walk/phone    36 taller pictures, for phones (0.9 MB)
preview/index.html       a stand-in for the Squarespace page, for checking the motion
preview/images           sample photos and the real book covers
docs/squarespace-setup.md
docs/make-a-film.md
CLAUDE.md                rules Claude follows in this repo
```

The first preview loaded about 12 MB of pictures. This version loads 3 MB on a computer and under 1 MB on a phone.

## Common changes

| Grant says | Claude does |
|---|---|
| "Change the headline" | Nothing here. It's a text block in Squarespace. |
| "The walk is too long" | Lower `screensPerSection` in `SETTINGS.walk` |
| "The books turn too slowly" | Lower `screens` in `SETTINGS.books` |
| "Make the blue line thicker" | Raise `width` in `SETTINGS.blueLine` |
| "Lose the line at the top of the window" | Set `progressBar` to `false` |
| "I want a new kind of motion" | Add a function beside the others in `rtt.js`, give it a new anchor name, add it to the list in `start()`, add it to the preview page, and add a row to the table above |

## Working together

- `main` is the working copy. `live` is what the website runs.
- Start by pulling the latest. Finish by pushing, with a plain sentence about what changed.
- For anything bigger than a setting, use a branch and a pull request so the other person can look first.
- To publish: check the preview, then merge `main` into `live`.
- To undo: put `live` back to the last commit that worked.

To see the preview, download the repo, run `python3 -m http.server` in its main folder, and open `localhost:8000/preview/`. Claude Code can do this for you.

## What has been tested

- The preview page at computer, tablet and phone sizes in Chrome, and with reduced motion turned on.
- The church walk, 3D book and blue line on the real layout of a page from rd2tell.com, in desktop Chrome. That test ran in one browser tab. Nothing was saved to the site.

## What still needs checking on the hidden page

- A real iPhone and a real Android phone
- A real Squarespace Video block in the `film` section
- The `results` and `doors` sections with real Squarespace text blocks
- How the page feels to edit. The motion turns itself off inside the editor, so you should see a plain page there.

## Before it can go live

1. **Adam turns on the public link.** Squarespace can only load the code from a public address, and this repo is private right now. The steps are in the setup guide.
2. **Grant builds the hidden page and approves it.**
3. **The film gets Grant's own voice.** The narrator now is an AI stand-in.
