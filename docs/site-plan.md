# The whole site, page by page

Every page on rd2tell.com as of December 23, 2026, and how to build it with normal Squarespace blocks and the section names from [DESIGN.md](../DESIGN.md).

**Words:** the preview pages carry Grant's wording from the live site, copied December 23, 2026. Compare with the live page before you build, and use the live page if they differ. Don't drop anything without asking Grant.

**Changed on purpose in the preview:** Partner says real change doesn't happen "in a single morning" in place of "2.5 hours," because Workshops says 3.5. The sample blog post sends gifts to `rd2tell.com/give`. A few long paragraphs on Speaking, Partner and Before the Harvest are trimmed. Get the full versions from the live pages.

**Order:** build each page under **Not Linked**, get Grant's OK, then swap it in at the same web address so old links keep working.

## Menu

Home · Speaking · **Equipping** (Workshops, Messiah?, Resources) · **Free** (Evangelism Culture Quiz, Before the Harvest, Gospel Presentations, Blog, Ask) · Partner · Give · **More** (Heaven, About Grant, Contact, How Can I Help?, FAQs)

**Footer on every page:** Grant's email and phone, "Serving North America. Based in Firestone, Colorado (80504)," Grant's quote, the 501(c)(3) line with the EIN, Facebook, Instagram, YouTube, email list, Privacy Policy.

## Build these with normal blocks

| Page | Preview | Sections, in order |
|---|---|---|
| **Home** `/home` | [index](../preview/index.html) | `walk-1` to `walk-3` · `film` (Meet Dave, uploaded to Squarespace, plays on the page) · `rise-1` mission · `cards` what we do · `blue-line` workshop · `results` · `quotes` Fruit from the Field · `books` · `rise-2` Meet Grant · `logos` churches · `film-2` God gave you a story (Grant's voice, uploaded to Squarespace, plays on the page) · `doors` |
| **Workshops** `/workshops` | [workshops](../preview/workshops.html) | `hero` · `film` pastors video · `rise-1` a different kind of training, what people leave with · `steps` the morning · `cards` ongoing care · `rise-2` the story from Canada and two short videos · `quotes` · `rise-3` price and Accordion block with all seven questions · closing |
| **Speaking** `/speaking` | [speaking](../preview/speaking.html) | `hero` · `blue-line` preaching, revival, men's events, each with its bullet list · `cards` coaching, something built for you · `quotes` · `rise-1` about Grant · closing with the honorarium note |
| **Messiah?** `/messiah` | [messiah](../preview/messiah.html) | `books` with the title and one cover · `rise-1` how each side reads it · `rise-2` questions inside · Grant's "Look inside" reader · closing. Quiet page: see DESIGN.md |
| **Resources** `/resources` | [resources](../preview/resources.html) | `hero` · `books` all five · `cards` one per book · `cards-2` free tools · `rise-1` find us online |
| **Before the Harvest** `/before-the-harvest` | [before-the-harvest](../preview/before-the-harvest.html) | `hero` · `rise-1` people come to faith before the event · `steps` three phases · `rise-2` what it looks like in one life · `rise-3` this is for you if, and Accordion block with all six questions · `rise-4` partnership, not passivity · closing |
| **Partner** `/partner` | [partner](../preview/partner.html) | `hero` · `rise-1` why partnership · `cards` four levels, with the tax note · `rise-2` what every partnership includes · `steps` how it works · `rise-3` about Grant · closing |
| **About Grant** `/about-grant` | [about](../preview/about.html) | `hero` with his photo · `rise-1` his calling · `steps` life-shaping experiences · `cards` formal training, all six · `rise-2` ministry experience, author, personal life · `quotes` · closing |
| **How Can I Help?** `/howcanihelp` | [help](../preview/help.html) | `hero` · `doors` give, pray, share · `cards` where a gift goes · `rise-1` how to pray, all four · `rise-2` know a pastor · closing |
| **Give** `/give` | [give](../preview/give.html) | `hero` · `results` · `rise-1` what giving covers · closing with the Zeffy button |
| **FAQs** `/faqs` | [faqs](../preview/faqs.html) | `hero` · one `rise` section with an Accordion block for each group: The Ministry, What We Offer, Accountability, Booking and Logistics |
| **Contact** `/contact` | [contact](../preview/contact.html) | `hero` · `rise-1` with the Form block already on the page · `cards` find us online |
| **Free devotional** `/40dayfreedownload` | [devotional](../preview/devotional.html) | `hero` with the download button · `books` one cover · `rise-1` meet Grant · `quotes` · closing |
| **Devotional signup** `/yourfaithvoice` | use `contact` | `hero` · `rise-1` with its Form block |
| **Blog** `/blog` | [blog](../preview/blog.html), [one post](../preview/blog-post.html) | Keep Squarespace's own blog. The previews show the look to aim for in Site Styles. No motion inside posts. |
| **Privacy Policy** `/privacy-policy` | none | Plain text. No motion. |

"Closing" is a dark `rise` section: a short headline, one line, one or two buttons.

## Keep these working tools as they are

Grant built these with code, and they work. **Don't rebuild them.** Keep the code block, put a small `hero` above it where noted, and match its fonts and colors to DESIGN.md later, one at a time.

| Page | What it is | Depends on |
|---|---|---|
| **Heaven** `/heaven` | Billy, the AI guide, and the gospel presentation. No `hero`. | Grant's own server for Billy (`billy.grant-reed.workers.dev`) |
| **Welcome** `/welcome` | Next steps for a new believer | Email signup through a Google script, a printable PDF, links to Bibles and churches |
| **Evangelism Culture Quiz** `/evangelism-quiz` | 14 questions for pastors | A Squarespace Form block on the page |
| **Quiz Thank You** `/quiz-thank-you` | Where the quiz sends people | |
| **Gospel Presentations** `/pastors-1` | Four ways to explain the gospel. Add a `hero`. | |
| **Ask** `/ask` | Questions and email signup. Add a `hero`. | A Google Form |
| **Ready Check** `/readycheck` | Five questions for a leadership team | A Squarespace Form block |
| **Look inside** on `/messiah` | A page-turning sample of the book | |

Before moving any of them, copy its code somewhere safe. After moving it, test it from start to finish.

## Other pieces to carry over

- **Videos on Workshops:** YouTube `xW0QO-t_M4g`, `Xreg-jrW4Sw`, `ikYfdHlmK9Q`, `ID_dyGuMkF0`
- **Downloads:** workshop one-pager, partnership one-pager, 40-day devotional, memory verse cards, announcement template
- **Giving:** Zeffy at `zeffy.com/en-US/donation-form/support-ready-to-tell-ministries`
- **Books:** links are in `preview/resources.html`. *Messiah?* comes out January 1, 2027. Until it has its own listing, its button goes to Grant's Amazon author page.

## Ask Grant before moving these

| Page | Question |
|---|---|
| `/pastors` | An older landing page. Retire it and forward it to `/workshops`? |
| `/holding` | A storage page. Hide it? |
| `/home-1-1-1-2` | The announcement template. Give it a real address, like `/announcements`? |
| `/connect` and `/certificate` | The devotional sends readers to both, but neither page exists. Build them? |
| Welcome pop-up | Keep it off the new home page? It would cover the church walk. |
| Testimonials | "Read More Testimonials" on the home page goes to Before the Harvest. Build a testimonials page? |

**Details that don't match from page to page.** Pick one answer, then use it everywhere:

- Workshop length: 3.5 hours on Workshops, 2.5 on Partner
- Home church: White Fields Calvary Chapel, or White Fields Community Church
- Field Guides or workbooks: the first 30 people, or congregations up to 100
- Service area: North America, or mainly within three hours of Firestone

## Search titles

These pages share a title with a different page, or have no description. Give each its own when you rebuild it.

| Page | Suggested title |
|---|---|
| `/workshops` | Everyday Evangelism Workshop for Churches |
| `/resources` | Books and Resources for Sharing Your Faith |
| `/partner` | Church Partnership Program |
| `/howcanihelp` | How You Can Help |
| `/pastors-1` | Build Your Gospel Presentation |
| `/privacy-policy` | Privacy Policy |
| `/faqs` | Frequently Asked Questions |
| `/messiah` | Messiah? by Grant Reed |
| `/heaven` | What Happens When You Die? (ask Grant) |
| `/before-the-harvest` | Before the Harvest: Preparing Your Church |

Write one plain sentence, under 155 characters, for each description.

## Done means

- Every page in the tables above is built, or Grant has decided to skip it
- Every button, phone link, form, download and video has been tried on a phone
- Every old web address still works or forwards
- `node tools/check.mjs` passes
- Grant has approved each page
