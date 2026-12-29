# Instructions for Claude in this repo

Read `HANDOVER.md` before doing anything. It has the full picture.

**Before you add or change any page, section or animation, read `DESIGN.md` and follow its checklist. For pages, also read `docs/site-plan.md`. This applies every time, even for small requests.** If a request goes against the guideline, say so in one sentence, suggest the closest thing that fits, and let the person decide. If they change a rule, update `DESIGN.md` in the same commit.

Rules that always apply:

1. **Words live in Squarespace.** Never put page wording, prices, links, book titles or photos into `animations/rtt.js`. If a request is about wording or pictures, walk the person through changing it in the Squarespace editor.
2. **Pull before you start, push when you finish.** Two people share this repo.
3. **`main` is the working copy. `live` is what the website runs.** Only update `live` when the person says to publish.
4. **Check before you push.** Run `node tools/check.mjs` and fix what it lists. Then look at the pages you changed at computer width and at phone width (390 pixels).
5. **Never change the live website yourself unless the person asks for that exact change.** Build on a hidden page first.
6. **Leave Grant's working tools alone** (Heaven, the quiz, Gospel Presentations, Ask, Ready Check, Welcome, Look inside). Move their code as it is. Never rebuild them unless he asks.
7. Keep it one plain JavaScript file with no build step and no outside libraries, so either of us can fix it.
8. Keep the reduced-motion path working (`calm` in the code). Some visitors get sick from motion.
9. **This repo is public.** Never commit passwords, API keys, donor details or anything from visitor forms.
10. **The films live inside the site.** That means Meet Dave, God Gave You a Story and the film for pastors. Upload them to Squarespace and play them on the page in a Video block. Never link them out to another tab, page or website.
11. **Never clear or replace Grant's existing Code Injection or Custom CSS.** They hold his Google Ads tag, the quiz fix, the welcome pop-up and the site's styling. Add below them. Details are at the top of `docs/squarespace-setup.md`.
12. **Save versions.** Before changing anything in Squarespace, make the backup in `docs/versions.md`, and finish with a change log entry. Code versions save themselves when `live` is published, so write commit messages a non-developer understands. To undo a publish, use **Go back to a version**. Never force-push, and never delete a version, a `kept/` branch or a backup page unless the person asks.
13. **Ask what Grant wants first.** If he has no wish list yet, offer the interview at the end of `START-HERE.md`. If he has one, read it before suggesting anything.
14. Explain things in plain English. Neither owner is a developer. Grant is new to AI: give him one step at a time, tell him exactly what to click, and wait for him to say it's done. `START-HERE.md` is his guide.
