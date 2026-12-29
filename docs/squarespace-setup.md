# Putting the animations on Squarespace

Grant does this part, with his Claude helping. **Work on a hidden page.** The live home page doesn't change until you decide it should.

Squarespace moves its menus around now and then. If a name here doesn't match, look for the closest one.

## What's already in Grant's Squarespace

Adam's Claude looked inside on December 23, 2026 and changed nothing. Read this before touching any code box.

**Site-wide header code** (`Pages > Custom Code > Code Injection > Header`) already holds three things. **Never clear or replace that box.**

| What's there | What it does | Watch out |
|---|---|---|
| Google tag | Tracks Grant's Google Ads | Losing it breaks ad tracking |
| Quiz fix | Hides the results form until the quiz is finished | It only works at the address `/evangelism-quiz`. Keep that address. |
| Welcome pop-up | Shows "Everyday Evangelism Workshop" with church logos on a visitor's first visit | It appears on new hidden pages too, and would cover the church walk on the new home page |

**About the pop-up**

- It shows once per browser. In a private window it comes back every time, so close it and carry on testing.
- It's already kept off `/heaven`, `/quiz-thank-you` and `/messiah`.
- Ask Grant before the new home page goes live: keep the pop-up off the home page? We suggest yes, because the church walk is the welcome now.
- **For Claude:** the pages it skips are in `EXCLUDED_PATHS`. Don't add an empty entry or `/` for the home page. The way that list is checked, it would turn the pop-up off everywhere. Test for the home page by itself.

**Custom CSS** (`Pages > Custom Code > Custom CSS`) already styles the whole site:

- Sections using the bright color theme get a navy gradient, whatever background you pick. Use a light theme for the three walk sections and any cream or white section.
- The header is a navy band with a thin gold line on every page except the current home page. The new home page will get the band too.
- The rest styles the old code-built pages. Leave it until every old page is replaced.

**Old pages under Not Linked:** Grant keeps backups there, some switched off (grayed out). Don't build on them or delete them. Make a new page.

## Before you start

In **Site Styles**, set the fonts and colors from [DESIGN.md](../DESIGN.md) once. Then every new page starts out right. Site Styles change the live site too, so compare a few live pages before you save.

## 1. Make a hidden page

In **Pages**, scroll down to **Not Linked**, click **+**, and add a blank page. Call it `Home test`. Visitors won't find it in your menu.

Hover over the page's name and click the gear to open **Page Settings**. Under **General**, **Enable Page** has to be on before you can see the page in a private window. Under **SEO**, hide it from search engines while you're testing.

In the editor, the top left has **Publish**, **Save** and **Exit**. On this hidden page, publishing is safe. Before you click it, check that the name at the top of the screen is your hidden page.

## 2. Build the sections with normal blocks

This example is the home page. For any other page, use its row in [site-plan.md](site-plan.md) and its preview page.

Add sections in this order, using regular Text, Button, Image and Video blocks. Don't use Code blocks. That's what keeps it easy to edit.

| # | Section | Name it |
|---|---|---|
| 1 | Three sections for the walk. Words in the **left third** of each, because the church sits on the right | `walk-1` `walk-2` `walk-3` |
| 2 | Where would you like to start? Four text blocks in one row, each with one link | `doors` |
| 3 | One honest question about eternity (steps below) | `film-3` |
| 4 | Clear gospel preaching, with photos and text on alternating sides | `blue-line` |
| 5 | From people who heard him preach | `quotes` |
| 6 | One Million. In **Edit Section > Background**, add the tent photo, and darken it until white words are easy to read | `rise-2` |
| 7 | The Meet Dave film (steps below) | `film` |
| 8 | The workshop, with photos and text on alternating sides | `blue-line-2` |
| 9 | The results. Put each percentage on its own line | `results` |
| 10 | Fruit from the field | `quotes-2` |
| 11 | The books, one Image block per cover, all the same height | `books` |
| 12 | Meet Grant | `rise-3` |
| 13 | Church logos | `logos` |
| 14 | God Gave You a Story (steps below) | `film-2` |
| 15 | The closing section | `rise-9` |

Where the preview shows two buttons side by side, use two Button blocks.

**Workshops page,** in order: `hero` · `film` the film for pastors · `film-2` hear from pastors · `rise-1` · `steps` · `cards` · `rise-2` · `quotes` · `cards-2` two ways to train · `rise-3` · `rise-9`

The preview page has sample wording for all of it. Use it, change it or replace it.

**Colors:** in **Edit Section**, pick the plain **Bright** theme (not Bright Bold or Bright Inverse) for every navy section. The Dark themes show near-black on this site, not navy, unless you change them in Site Styles. The light themes show plain white, so set cream in Site Styles if you want it.

Set each section's background color and text color the way you like. The three walk sections are the exception: the church picture replaces their background, and their text shows in navy.

### The Meet Dave film

The film is housed inside the site and plays on the page. Visitors never leave to watch it.

1. Download the [film with captions](make-a-film.md#the-dave-film) to your computer. It's about 31 MB.
2. Add a **Video block** to the film section. Don't use an Image block with a link.
3. In the block, **upload the file**. Don't paste a web address.
4. Add `preview/images/film-poster.webp` as the featured image. If Squarespace won't take that file type, save it as a JPG first.
5. Leave autoplay and loop off, and keep the player controls on.
6. Drag the bottom edge of the block up until it hugs the video. Extra height shows as a white strip.
7. Press play on the page. A play button should show on the picture, and the film should play right there with no new tab.

Squarespace gives every plan 30 minutes of video storage and allows files up to 500 MB in a Video block. This film uses about a minute and a half. (Squarespace help pages, checked December 23, 2026.)

When Grant records the narration, upload the new version to the same block.

### The God Gave You a Story film

This one is already in Grant's own voice. It sits just above the doors on the home page, because it ends with "Find your next step."

1. Download the [film with captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/55ae7ca5-1ae2-4cb9-999a-443309308a48.mp4). It's about 27 MB.
2. Follow steps 2 to 7 above in its own section. Use `preview/images/film-story-poster.webp` as the featured image.
3. Name the section `film-2`.

### One honest question about eternity

Grant hasn't recorded this video yet. **Until he does,** use an Image block with `preview/images/question-poster.webp`. The question is already on the picture. The section moves the same way with a picture or a video.

**Once it's recorded,** swap the Image block for a Video block. Paste the YouTube address or upload the file, and use the same picture as the featured image.

### The film for pastors

This one goes on the **Workshops** page, right after the top section.

1. Download the [film with captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/9fe10cdf-fe6a-4076-b76c-ac6027377391.mp4). It's about 54 MB.
2. Follow steps 2 to 7 above in its own section. Use `preview/images/film-pastor-poster.webp` as the featured image.
3. Name the section `film`. The video of pastors talking about Grant comes next, and becomes `film-2`.

The narrator is a stand-in. When Grant records it, upload the new version to the same block.

Together the three films use about three and a half minutes of the 30.

## 3. Name the sections

In the editor, move your mouse over a section and click **Edit Section** on the right. In the **Design** tab, **Anchor Link** is at the bottom. Type the name exactly, without the `#`:

Use the names from the table in step 2. For other pages, the names are in [site-plan.md](site-plan.md). Each name can be used once on a page, which is why some have a number.

## 4. The public link (already done)

Adam turned this on December 23, 2026. The repo is public and its web address runs from the `live` branch. There's nothing to do here.

## 5. Add one line of code

On the hidden page only: click the gear beside its name in **Pages**, then **Advanced > Page Header Code Injection**. Paste this and save:

```html
<script src="https://clanchief86.github.io/ready-to-tell-site/animations/rtt.js" defer></script>
```

You won't need to paste it again. When the code is updated and published, the page picks it up, usually within about 10 minutes.

Your plan allows this. The site already uses Code Injection.

## 6. Look at it

Open the page's address in a **private window**, signed out of Squarespace. The motion is turned off inside the editor on purpose.

Then check it on your phone:

- Can you read every headline over the picture?
- Does every button and book go to the right place?
- Does it feel smooth?

## 7. Go live

Once several pages are ready, move the line from step 5 to the site-wide spot. In **Pages**, scroll to the bottom and open **Custom Code > Code Injection**.

1. Copy everything in the **Header** box into a document first, as a backup.
2. Click at the very end of the box, after the last `</script>`, and press Enter.
3. Paste the line there and save. **Don't delete anything already in the box.**
4. Check that the quiz still works and the pop-up still shows.

Then delete the line from the single pages. Pages with no section names aren't affected.

When you're happy with the home page, set the hidden one as your home page. Keep the old home page under Not Linked for a few weeks so you can switch back.

## If something looks wrong

- **Nothing moves:** make sure you're in a private window, the section names match exactly, and the public link from step 4 is on.
- **One section is wrong:** take the name off that section. It goes back to normal and the rest keep working.
- **Turn it all off:** delete the line from step 5.
- **The editor won't load:** add `/safe` after `/config` in your editing address. That opens Squarespace with custom code turned off, so you can remove the line.
