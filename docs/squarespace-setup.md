# Putting the animations on Squarespace

Grant does this part, with his Claude helping. **Work on a hidden page.** The live home page doesn't change until you decide it should.

Squarespace moves its menus around now and then. If a name here doesn't match, look for the closest one.

## Before you start

In **Site Styles**, set the fonts and colors from [DESIGN.md](../DESIGN.md) once. Then every new page starts out right. Site Styles change the live site too, so compare a few live pages before you save.

## 1. Make a hidden page

In **Pages**, add a blank page under **Not Linked**. Call it `Home test`. Visitors won't find it in your menu.

## 2. Build the sections with normal blocks

This example is the home page. For any other page, use its row in [site-plan.md](site-plan.md) and its preview page.

Add sections in this order, using regular Text, Button, Image and Video blocks. Don't use Code blocks. That's what keeps it easy to edit.

1. Three sections for the walk. Put the words in the **left third** of each one, because the church sits on the right.
2. A section with the Meet Dave film, uploaded to Squarespace (steps below)
3. The workshop, with photos and text alternating sides
4. The books, one Image block per cover, all the same height
5. The results
6. The rest of the home page, from the site plan
7. The doors

The preview page has sample wording for all of it. Use it, change it or replace it.

Set each section's background color and text color the way you like. The three walk sections are the exception: the church picture replaces their background, and their text shows in navy.

### The Meet Dave film

The film is housed inside the site and plays on the page. Visitors never leave to watch it.

1. Download the [film with captions](make-a-film.md#the-dave-film) to your computer. It's about 31 MB.
2. Add a **Video block** to the film section. Don't use an Image block with a link.
3. In the block, **upload the file**. Don't paste a web address.
4. Add `preview/images/film-poster.webp` as the featured image. If Squarespace won't take that file type, save it as a JPG first.
5. Leave autoplay and loop off, and keep the player controls on.
6. Press play on the page. A play button should show on the picture, and the film should play right there with no new tab.

Squarespace gives every plan 30 minutes of video storage and allows files up to 500 MB in a Video block. This film uses about a minute and a half. (Squarespace help pages, checked December 23, 2026.)

When Grant records the narration, upload the new version to the same block.

## 3. Name the sections

Click a section, choose **Edit Section**, and find **Anchor Link**. Type the name exactly:

`walk-1` `walk-2` `walk-3` `film` `blue-line` `books` `results` `doors`

## 4. Turn on the public link (Adam, one time)

In the GitHub repo:

1. **Settings > General > Change visibility > Public.** Anyone can then see the code. It holds no passwords, donor details or private notes.
2. **Settings > Pages.** Choose **Deploy from a branch**, pick `live`, and save.

## 5. Add one line of code

On the hidden page only: **Page Settings > Advanced > Page Header Code Injection**. Paste this and save:

```html
<script src="https://clanchief86.github.io/ready-to-tell-site/animations/rtt.js" defer></script>
```

You won't need to paste it again. When the code is updated and published, the page picks it up, usually within about 10 minutes.

Code Injection needs a Squarespace Core plan or higher, or one of the older plans that included it.

## 6. Look at it

Open the page's address in a **private window**, signed out of Squarespace. The motion is turned off inside the editor on purpose.

Then check it on your phone:

- Can you read every headline over the picture?
- Does every button and book go to the right place?
- Does it feel smooth?

## 7. Go live

Once several pages are ready, move the line from step 5 to the site-wide spot: **Settings > Advanced > Code Injection > Header**. Delete it from the single pages. Pages with no section names aren't affected.

When you're happy with the home page, set the hidden one as your home page. Keep the old home page under Not Linked for a few weeks so you can switch back.

## If something looks wrong

- **Nothing moves:** make sure you're in a private window, the section names match exactly, and the public link from step 4 is on.
- **One section is wrong:** take the name off that section. It goes back to normal and the rest keep working.
- **Turn it all off:** delete the line from step 5.
- **The editor won't load:** add `/safe` after `/config` in your editing address. That opens Squarespace with custom code turned off, so you can remove the line.
