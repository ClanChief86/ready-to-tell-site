# Grant, start here

You don't need to know code or AI to do this. Follow the steps in order. If you get stuck, take a screenshot, paste it into Claude and say, "I'm stuck here. What do I click?"

**Nothing you do in steps 1 to 6 changes what visitors see**, as long as you stay on the hidden page.

**See what you're building:** https://clanchief86.github.io/ready-to-tell-site/preview/index.html

## Who does what

| Claude does | You do |
|---|---|
| Reads the plan and tells you the next step | Sign in to Squarespace, GitHub and Claude |
| Fills in wording and settings in Squarespace through your browser, while you watch | Say yes or no when Claude asks |
| Names the sections, pastes the one line of code, checks the page | Upload the Meet Dave film, book covers and your photos |
| Finds out why something looks wrong | Drag blocks into place when Claude struggles with it |
| Changes how things move | Check it on your own phone |
| | Decide when a page goes live |

Claude is good at words, settings and finding problems. It's slower at dragging things around in the Squarespace editor. If it misses twice, say: **"Stop. Tell me exactly what to click and I'll do it."** That's often faster.

## 1. What you need

- **A computer with Google Chrome.** Not a phone or tablet.
- **A paid Claude plan.** Start with **Pro**, $20 a month. Move up to **Max**, $100 a month, only if you keep running out of usage.
- **Your Squarespace plan is fine.** It already allows the kind of code this needs.

## 2. Choose the model and the effort

The model is which Claude you're talking to. The effort is how long it thinks. Both are in the menu next to the send button.

> **Set the model to Opus 5.6 and the effort to Medium. Leave them there.**

| When | Model | Effort |
|---|---|---|
| **Almost everything:** planning, building pages, answering questions | **Opus 5.6** | **Medium** |
| Something is broken and the first fix didn't work | Opus 5.6 | High |
| Moving one of your working tools, like the quiz or Heaven | Opus 5.6 | High |
| Adding a new kind of motion | Opus 5.6 | High |
| The last check before a page goes live | Opus 5.6 | High |
| Small wording changes when you're low on usage | Sonnet 5.6 | Medium |

Put it back to Medium afterward. Higher effort is slower and uses up your plan faster. You don't need anything above High, and you don't need Fable.

If you see newer numbers than 5.6, pick the newest **Opus**.

## 3. Connect Claude to your browser

1. In Chrome, open the Chrome Web Store, find **Claude in Chrome** by Anthropic, and click **Add to Chrome**.
2. Sign in with the same Claude account.
3. Go to `claude.ai/customize/connectors`, find **Claude in Chrome**, and turn it on.
4. When you start a chat, check that Claude in Chrome is on for that chat too.
5. If you're offered a choice of approvals, choose the one where Claude **asks before it acts**.

Sign in to Squarespace yourself in that same Chrome window. Never paste a password into a chat.

## 4. Give Claude the plan

1. Accept the GitHub invitation Adam sent you.
2. In Claude, make a new **Project** called `Ready to Tell website`. Keep it private to you.
3. In the project's knowledge, click **+**, choose **GitHub**, and sign in to GitHub if it asks.
4. Pick `ClanChief86/ready-to-tell-site`. Select `START-HERE.md`, `HANDOVER.md`, `DESIGN.md`, `CLAUDE.md` and the `docs` folder.
5. Paste this into the project's instructions:

```text
I'm Grant. I'm new to AI and I don't write code. Use plain English.
Give me one step at a time and wait until I say it's done.
Follow CLAUDE.md, DESIGN.md and docs/site-plan.md every time.
Work only on hidden pages in Squarespace, under Not Linked.
Ask me before you save anything visitors could see, delete anything,
change Site Styles, or change the home page.
Never touch billing, domains or passwords.
Never clear or replace what's already in Code Injection or Custom CSS.
If you aren't sure something worked, say so.
```

When Adam tells you the files changed, click **Sync now** on the GitHub files in the project.

If GitHub gives you trouble, open each file on GitHub, download it, and drag it into the project instead.

### Your first message to Claude

Start a chat in the project and paste this:

```text
I'm Grant Reed with Ready to Tell Ministries. I'm new to AI and I don't write code.
Adam Gutierrez built a kit for my website, rd2tell.com:
https://github.com/ClanChief86/ready-to-tell-site

Read START-HERE.md, CLAUDE.md, HANDOVER.md, DESIGN.md, docs/site-plan.md
and docs/squarespace-setup.md before you do anything.
Tell me in a few plain sentences what we're building and what you must not touch.
Then wait for me.
```

## 5. Do one small test first

Don't start with the home page. It's the hardest one. In the same chat, paste this:

```text
Read START-HERE.md, DESIGN.md and docs/squarespace-setup.md.
Help me make one hidden test page in Squarespace called "Motion test"
with two sections: "hero" and "cards". Use sample words.
Then add the one line of code to that page only.
Use Claude in Chrome. Show me each step before you do it.
```

Open the page in a **private window** and on your phone. Your welcome pop-up will show first. That's normal, so just close it.

- **The words glide in and the cards rise:** everything is connected. Go to step 6.
- **Nothing moves:** paste this: `Nothing moves on my test page. Go through "If something looks wrong" in docs/squarespace-setup.md with me.`

## 6. Build the pages, one at a time

Go in this order. It starts easy.

1. About Grant
2. Workshops
3. Home
4. Speaking, Partner, Resources, Messiah?
5. Everything else in `docs/site-plan.md`

Start a **new chat for each page** and paste this, with the page name changed:

```text
Let's build the About Grant page as a hidden page.
Read its row in docs/site-plan.md and follow the page checklist in DESIGN.md.
Open the current live page and carry over all of its wording.
List the sections first and wait for my OK. Then we'll build one section at a time.
```

When it's finished, paste this:

```text
Check this hidden page against the live page and DESIGN.md.
List anything missing, any link that goes to the wrong place,
and anything hard to read at phone size. Don't fix anything yet.
```

Your *Messiah?* page already works. Don't rush a new one for the January 1 launch.

## 7. Go live

Do this only when you're happy with the page on your computer **and** your phone.

1. Tell Adam it's ready, so a second person looks at it.
2. For the home page, decide whether the welcome pop-up should stay off it. We suggest yes, because it would cover the church walk.
3. Paste this: `Walk me through swapping this page in at the same web address. Keep the old page under Not Linked so I can switch back.`
4. Click through the live page yourself.

**If something goes wrong,** put the old page back. If the motion is the problem, delete **only our one line** of code. The page still works without it.

## Changing the motion later

Changing words or photos never needs this. To make something move differently, go to `claude.ai/code`, choose `ready-to-tell-site`, set **Opus 5.6** and **High**, and say what you want in plain words. Ask Claude to open a pull request so Adam can look first. If Claude can't open or save to the repo, text Adam. He owns it, so he has to allow it.

## Good habits

- One chat for one job. Long chats get slower and use more of your plan.
- Say what you see, not what you think is wrong: "The third card is cut off on my phone."
- Screenshots help more than descriptions.
- Claude can be wrong. If it says something is done, look at the page.

*Model names, plans and menus checked December 23, 2026. They change, so go with what's on your screen.*
