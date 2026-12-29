# Design guideline

**Read this before adding a page, a section or an animation.** Then run the checklist at the bottom. To see every rule working, open [preview/design-guide.html](preview/design-guide.html).

## The one idea

**A blue line leads people from "not interested" to "tell me more."**

It's Grant's own picture for the moment a heart opens. On the site it walks a visitor to a church door, runs through the workshop, connects the steps and sweeps under each page title. Everything else stays calm so the line can do its work.

When a choice comes up, ask: *does this help someone take the next step, without pushing them?* Grace over guilt. Conversation over confrontation. Preparation over performance.

## Color

Use these eight. Don't add a ninth.

| Name | Code | Use it for | Never |
|---|---|---|---|
| Navy | `#1B365D` | Headings, buttons, dark sections | |
| Deep navy | `#152444` | Page tops, the book shelf, the footer | |
| Cream | `#FAF7EF` | The page itself | |
| White | `#FFFFFF` | A resting section, cards, church logos | |
| Ink | `#1B2A42` | Body text | |
| **The Blue Line** | `#2F86F6` | The line, the "after" bar, keyboard focus | Text, buttons, backgrounds |
| Lamp gold | `#F7C968` | Doors | Body text, thin lines, small icons |
| Pale blue | `#D5E1F6` | Body text on navy | Anything on cream |

**The Blue Line is not a brand accent.** If it shows up on buttons and icons, it stops meaning anything. It's also too light to read as text (3.3 to 1 on cream, and small text needs 4.5 to 1).

Readable pairs, already checked: ink on cream 13.5, navy on cream 11.3, white on navy 12.1, pale blue on navy 9.2, navy on gold 7.8.

**Rhythm:** alternate light and dark sections. Never put two dark sections next to each other, except above the footer.

<details><summary>Working tints the code already uses</summary>

Lighting, shadows and paper effects only. Don't pick from these for a design.

`#EDE6DA` paper sky · `#6FB1FF` line glow · `#FFF2CF` top of a door · `#FFFDF6` quote paper · `#FFFAF0` `#DDD2BB` book pages · `#2B5391` light in the deep navy · `#1D4B9A` `#A8432C` `#4B4A33` `#B67A22` spare book spines · `#0F1A33` `#0F1F43` `#14274F` `#1B386B` preview header · `#4D5B72` `#9AA8BD` preview form fields · `#000` image fades
</details>

## Type

Two typefaces. Both are already set in Squarespace.

| | Typeface | Computer | Phone |
|---|---|---|---|
| Heading 1, once a page | Adonis | 68 px | 38 px |
| Heading 2, opens a section | Adonis | 52 px | 32 px |
| Heading 3, names a card, step or door | Adonis | 28 px | 22 px |
| Body | Pontano Sans | 18 px | 17 px |
| Smallest text allowed | Pontano Sans | 15 px | 15 px |

- The script holds the walk's headlines to these sizes, so they never cover the church.
- Set these once in Squarespace **Site Styles > Fonts**. Don't set sizes block by block.
- The live pages now use five heading fonts (Adonis, Lora, Georgia, Pontano Sans and Inter). As each page moves over, it changes to Adonis.
- Previews show Lora in place of Adonis, because Adonis is licensed through Squarespace.
- Write headings like a sentence. No all-capitals, no letter-spaced labels above headings.
- Keep lines under about 62 characters.

## Layout

- Content is at most 1240 px wide. On phones, leave at least 20 px on each side.
- Section padding is about 100 px top and bottom on computers, 60 px on phones.
- Left-align by default. Center only short statements, books, logos and the closing section.
- Round corners: 16 px for photos and cards. Buttons are pills.
- Photos in one section share one shape. Use 16:10 landscape in `blue-line`.

**Buttons:** one main button per section, plus at most one outlined button. Navy on light sections, white on dark. Say what happens: "Text Grant," "See the workshop." Never "Click here" or "Learn more." At least 44 px tall.

**Photo backgrounds:** one per page at most, on a dark section, with a navy overlay strong enough to read white words. Use a real photo from the ministry.

**Someone who isn't a believer may land on any page.** Keep "Questions about God?" in the menu everywhere. On the home page, speak to that person directly and early, in plain words, with a real person to text.

## Pictures

**Story pictures** are handmade clay and paper: matte clay people, felt grass, cardboard edges, warm late-afternoon light. Dave wears a mustard cardigan over a rust shirt. One glowing blue line runs through the scene. Prompt to start from:

> Handmade claymation scene, matte clay figures with visible fingerprints, felt and corrugated cardboard set, warm golden-hour light, shallow depth of field, navy, cream, mustard and rust palette, one glowing blue ribbon line running through the scene, no text.

**Real people get real photos.** Grant, pastors, churches and workshop guests are always photographed, never made in clay or by AI. Never show an AI picture as a real event.

Every picture needs alt text that says what's in it. Book covers use the title plus "book cover."

## Words

- Plain, warm and short. Talk to one person as "you."
- Invite, don't pressure. No fear, guilt, countdowns or "last chance."
- Quote real people word for word, and only with permission.
- Give the source for any number. The 32% and 96% figures come from one workshop, so say "at one recent workshop."
- Say "Blue Line moment" the way Grant does: when someone moves from disinterest to interest.

## Motion

Motion explains or guides. If it only decorates, leave it out.

| Rule | Number |
|---|---|
| Different motions on one page | 5 at most, not counting `rise` (home can have more) |
| Long hold sections (`walk`, `books`) | 2 at most on a page |
| One-time moves | 0.35 to 1.6 seconds, ease out |
| Travel distance | 60 px or less |
| Tilt | 20 degrees or less, except books and doors turning |
| Things that loop forever | None, except the small scroll hint on the walk |
| New picture weight per page | 3 MB on computers, 1 MB on phones |

- Scroll drives it. The visitor sets the pace and can go backward.
- Words must be readable without waiting for motion.
- When a visitor's device asks for reduced motion, show the finished state with no movement.
- Every video shows a round white play button in the middle of its picture. Without one it looks like a photo. On Squarespace, use a Video block, not an Image block with a link.
- Videos play where they sit on the page. Never send a visitor to another tab, page or website to watch one. Our own films are uploaded to Squarespace itself.
- In a film, hold the last picture until the voice finishes. If the voice says a web address, show it on screen.
- Never show a photo wider than its file. For a photo that fills half the page, upload one at least 1,500 pixels wide.
- No sound, no autoplay, nothing that takes over the scroll wheel.

### Which one do I use?

| Section name | Use it for | Don't use it for |
|---|---|---|
| `walk` | The opening of the home page, and nowhere else | Inside pages |
| `hero` | The top of every inside page | The home page, *Messiah?*, Heaven |
| `film` | One video that matters | Rows of short clips |
| `blue-line` | A story told in 2 to 5 photos | Facts or lists |
| `steps` | 3 to 5 things that happen in order | Choices |
| `cards` | 2 to 6 choices or facts of equal weight | Steps |
| `quotes` | 2 to 4 short testimonials | Scripture |
| `results` | 1 to 3 percentages with a source | Prices or counts |
| `books` | Book covers | Other products |
| `logos` | Churches who said yes to being shown | |
| `doors` | One question with 2 to 4 answers. On the home page, right after the walk. On other pages, near the end | A menu |
| `rise` | Everything else | |

## Pages that need special care

- ***Messiah?*** is written for Jewish readers, honest skeptics and Christians together. Keep it quiet: deep navy, the book, and `rise`. No church walk, no clay figures, no crosses, no `hero` sweep. Use the names Grant uses on the page, such as Yeshua and the Hebrew Bible.
- **Heaven** is a conversation with someone who may be hurting. No motion around it, no pop-ups, nothing for sale. Never remove its crisis notice.
- **The Prayer Tree** shows real people's first names. Never copy, quote or screenshot them.
- **Give:** no pressure and no guilt. Keep the tax wording exactly as Grant has it.
- **Privacy, forms and prices:** never change the wording without Grant.

## Checklist: adding a page

1. Find the page in [docs/site-plan.md](docs/site-plan.md). If it's new, add it there first, with one sentence on who it's for and the one thing they should do next.
2. Start with `hero`, end with one clear next step, and pick what goes between from the table above.
3. One Heading 1. Section titles are Heading 2. Cards, steps and doors start with a Heading 3.
4. Use normal Squarespace blocks for all words, buttons and pictures. Code blocks are only for the working tools listed in the site plan.
5. Alternate light and dark sections.
6. Write the page's own search title and description.
7. Build it under **Not Linked** first. Check it on a real phone.

## Checklist: adding an animation

1. Can one of the twelve already do it? Use that.
2. Say in one sentence what it helps the visitor understand. If you can't, stop.
3. Write one function in `animations/rtt.js` beside the others. Give it a one-word section name.
4. Use only the colors above, through the names in `SETTINGS.colors`.
5. Handle `calm` (reduced motion) and phones.
6. Never move, hide or rewrite Grant's words, except to fade them in. If the code fails, the page must still read normally.
7. Add it to `preview/design-guide.html`, the table above, and the table in `HANDOVER.md`.
8. Run `node tools/check.mjs`. Fix whatever it lists.
