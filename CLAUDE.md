# Instructions for Claude in this repo

Read `HANDOVER.md` before doing anything. It has the full picture.

Rules that always apply:

1. **Words live in Squarespace.** Never put page wording, prices, links, book titles or photos into `animations/rtt.js`. If a request is about wording or pictures, walk the person through changing it in the Squarespace editor.
2. **Pull before you start, push when you finish.** Two people share this repo.
3. **`main` is the working copy. `live` is what the website runs.** Only update `live` when the person says to publish.
4. **Check the preview before you push.** Look at `preview/index.html` at computer width and at phone width (390 pixels).
5. **Never change the live website yourself unless the person asks for that exact change.** Build on a hidden page first.
6. Keep it one plain JavaScript file with no build step and no outside libraries, so either of us can fix it.
7. Keep the reduced-motion path working (`calm` in the code). Some visitors get sick from motion.
8. Never commit passwords, API keys, donor details or anything from visitor forms.
9. Explain things in plain English. Neither owner is a developer.
