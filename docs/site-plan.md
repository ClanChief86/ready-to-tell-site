# The whole site, page by page

Every page on rd2tell.com as of December 29, 2026, and how to build it with normal Squarespace blocks and the section names from [DESIGN.md](../DESIGN.md).

**Words:** the preview pages carry Grant's wording from the live site, checked December 29, 2026. Compare with the live page before you build, and use the live page if they differ. Don't drop anything without asking Grant.

**Changed on purpose in the preview:** Partner says real change doesn't happen "in a single morning" in place of "2.5 hours," because Workshops says 3.5. The sample blog post sends gifts to `rd2tell.com/give`. A few long paragraphs on Speaking, Partner and Before the Harvest are trimmed. Get the full versions from the live pages.

**Order:** build each page under **Not Linked**, get Grant's OK, then swap it in at the same web address so old links keep working.

## Menu

**Suggested:** Speaking · Workshops · Resources · Messiah? · One Million · Give · About Grant · Contact, then **Questions about God?** as an outlined button on the right. It goes to `/heaven`, so someone who isn't a believer sees a way in on every page. Everything else goes in the phone menu and the footer.

**On the live site December 29:** Home · Speaking · Equipping (Workshops, Messiah?, Resources) · Free (Evangelism Culture Quiz, Before the Harvest, Gospel Presentations, Blog, Ask) · Community (The Prayer Tree, 12 Days of Prayer) · Partner · Give · More (Heaven, About Grant, Contact, How Can I Help?, FAQs). One Million isn't in his menu yet.

**Footer on every page:** Grant's email and phone, "Serving North America. Based in Firestone, Colorado (80504)," Grant's quote, the 501(c)(3) line with the EIN, Facebook, Instagram, YouTube, email list, Privacy Policy.

## Build these with normal blocks

| Page | Preview | Sections, in order |
|---|---|---|
| **Home** `/home` | [index](../preview/index.html) | `walk-1` to `walk-3` good news, we preach it, we help you tell it · `doors` where would you like to start · `film-3` one honest question about eternity (Grant's first question video, not recorded yet) · `blue-line` Grant's preaching, real photos · `quotes` from people who heard him · `rise-2` One Million, photo background · `film` Meet Dave (uploaded to Squarespace, plays on the page) · `blue-line-2` workshop · `results` · `quotes-2` Fruit from the Field · `books` · `rise-3` Meet Grant · `logos` · `film-2` God gave you a story (Grant's voice, uploaded to Squarespace, plays on the page) · closing |
| **One Million** `/onemillion` | [onemillion](../preview/onemillion.html) | For anyone who wants to help reach a million people in one day. Next step: pick a way to help. `hero` with a photo background · `cards` media, give, pray · `rise-1` pray with us, all six · closing |
| **Workshops** `/workshops` | [workshops](../preview/workshops.html) | `hero` · `film` the film for pastors (uploaded to Squarespace, plays on the page) · `film-2` hear from pastors · `rise-1` a different kind of training, what people leave with · `steps` the morning · `cards` ongoing care · `rise-2` the story from Canada and two short videos · `quotes` · `cards-2` two ways to train your people · `rise-3` price and Accordion block with all seven questions · closing |
| **Speaking** `/speaking` | [speaking](../preview/speaking.html) | `hero` · `blue-line` preaching, revival, men\'s events, each with its bullet list · `quotes` with names · `cards` coaching, something built for you · `rise-1` about Grant · closing with the honorarium note |
| **Messiah?** `/messiah` | [messiah](../preview/messiah.html) | `books` with the title and one cover · `rise-1` how each side reads it · `rise-2` questions inside · Grant's "Look inside" reader · closing. Quiet page: see DESIGN.md |
| **Resources** `/resources` | [resources](../preview/resources.html) | `hero` · `books` all five · `cards` one per book · `cards-2` free tools · `rise-1` find us online |
| **Before the Harvest** `/before-the-harvest` | [before-the-harvest](../preview/before-the-harvest.html) | `hero` · `rise-1` people come to faith before the event · `steps` three phases · `rise-2` what it looks like in one life · `rise-3` this is for you if, and Accordion block with all six questions · `rise-4` partnership, not passivity · closing |
| **Partner** `/partner` | [partner](../preview/partner.html) | `hero` · `rise-1` why partnership · `cards` four levels, with the tax note · `rise-2` what every partnership includes · `steps` how it works · `rise-3` about Grant · closing |
| **About Grant** `/about-grant` | [about](../preview/about.html) | `hero` with his photo · `rise-1` his calling · `steps` life-shaping experiences · `cards` formal training, all six · `rise-2` ministry experience, author, personal life · `quotes` · closing |
| **How Can I Help?** `/howcanihelp` | [help](../preview/help.html) | `hero` · `doors` give, pray, share · `cards` where a gift goes · `rise-1` how to pray, all four · `rise-2` know a pastor · closing |
| **Give** `/give` | [give](../preview/give.html) | `hero` with the one million goal, both Zeffy buttons and the tax wording · `rise-2` why · `results` · `rise-1` what giving covers · closing with monthly giving |
| **FAQs** `/faqs` | [faqs](../preview/faqs.html) | `hero` · one `rise` section with an Accordion block for each group: The Ministry, What We Offer, Accountability, Booking and Logistics |
| **Contact** `/contact` | [contact](../preview/contact.html) | `hero` · `rise-1` with the Form block already on the page · `cards` find us online |
| **Free devotional** `/40dayfreedownload` | [devotional](../preview/devotional.html) | `hero` with the download button · `books` one cover · `rise-1` meet Grant · `quotes` · closing |
| **Devotional signup** `/yourfaithvoice` | use `contact` | `hero` · `rise-1` with its Form block |
| **Blog** `/blog` | [blog](../preview/blog.html), [one post](../preview/blog-post.html) | Keep Squarespace's own blog. The previews show the look to aim for in Site Styles. No motion inside posts. |
| **Privacy Policy** `/privacy-policy`, **Texting Terms** `/texting-terms` | none | Plain text. No motion. |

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
| **The Prayer Tree** `/prayer-tree` | People add first names to pray for, and get a private link by email. The names are real people. Never copy them anywhere. | Grant's own code and email |
| **12 Days of Prayer** `/12days` | A new prayer opens each day, December 25 to January 5, with email and text signup | A Google script, his own code |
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
| 12 Days of Prayer | It ends January 5. Hide it after that, or turn it into something that runs all year? |
| Messiah? countdown | It runs out January 1. What replaces it? Then "Pre-order on Kindle" becomes a buy button. |
| Email signup | The live home page button "Help me share my faith" goes to `/yourfaithvoice`. The preview's door goes to the free devotional. Which one? |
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

## What changed on December 29, 2026

Grant asked for two things after he and Katie went through the preview:

1. **Preaching and speaking stand beside the workshops.** The home page now says so first, shows his preaching before the workshop, and quotes people who heard him.
2. **A clearer way to reach the lost directly.** "Questions about God?" is on every page, the first door goes to `/heaven`, and the home page has its own section for someone who isn't a believer.

Brought over from his live site: One Million, the new Give page, the Kindle pre-order link, and the Prayer Tree, 12 Days and Texting Terms pages.

Later the same day, Grant shared where the ministry is heading, and the preview follows it:

3. **Media carries the gospel straight to the lost.** The home page now opens that conversation with a video, built around one question about eternity. The slot is ready. The video isn't recorded yet, so the picture and the question on it are stand-ins. Grant's own example: an engaging question or idea on YouTube that helps people think about eternity.
4. **The workshop grows into training that leaders run themselves.** Grant expects to lead only a limited number in person each year. The Workshops page now shows two paths: Grant comes to you, and your leaders teach it. The second is marked "in the works" because the online training doesn't exist yet. Don't put a price, a date or a number of workshops on the page until Grant gives them.

**The wording in both sections is new, so Grant needs to approve it.**

**When the question videos start:** post each one on YouTube, and put the best one in the home page slot. When there are four or more, build a Watch page and add it to the menu. Keep each to one question, with "Talk it through" or "Text Grant" as the only next step.
