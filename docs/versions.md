# Versions: how to go back

Two different things get saved in two different places.

| What | Where its versions are | Who saves them |
|---|---|---|
| **How things move** (this repo) | [Releases](https://github.com/ClanChief86/ready-to-tell-site/releases) | GitHub, by itself, every time `live` is published |
| **Pages, words, photos, code boxes** (Squarespace) | A backup page or file, made before each change | Claude and Grant, using the steps below |

Going back in one doesn't change the other.

## The code: go back in one minute

Works on a phone. Adam or Grant can do it.

1. Open [Releases](https://github.com/ClanChief86/ready-to-tell-site/releases) and find the last version that worked. Each one lists its date and what changed.
2. Open [Go back to a version](https://github.com/ClanChief86/ready-to-tell-site/actions/workflows/go-back.yml) and click **Run workflow**.
3. Type the version, like `v3`, and click the green button.
4. Wait about 10 minutes, then look at the site in a private window.

Nothing is erased. Going back makes a new version, so you can go forward again the same way. Work that wasn't published yet is kept on a branch starting with `kept/`. The guides and rules don't go back, only the motion and the preview.

## Squarespace: back up before every change

**Claude: do this every time, before the first edit. Don't skip it for small changes.**

**Before changing a page that visitors can see**

1. In **Pages**, open the page's settings (the gear) and choose **Duplicate Page**.
2. Name the copy `BACKUP 2026-12-23 About Grant`, with today's date and the real page name.
3. Make sure the copy is under **Not Linked** with **Enable Page** off.
4. Tell Grant the backup's name, then start.

**Before changing Code Injection, Custom CSS or a code block**

1. Copy everything in the box into a new text file named `BACKUP 2026-12-23 header code`, with today's date and the box's name.
2. Give Grant the file to keep in his Claude project. Don't put it in this public repo.
3. Change only what was asked. Never clear the box.

**Before changing Site Styles**, take a screenshot of the current settings. Squarespace changes the whole site at once.

**To go back,** rename the broken page, give the backup its old web address, turn on **Enable Page**, and move it back into the menu. For a code box, paste the saved text back in.

Keep the last three backups of each page. Ask Grant before deleting older ones.

## The change log

At the end of every session that changed something in Squarespace, Claude writes this and Grant adds it to his Claude project file called `Website change log`, newest first. He texts it to Adam if visitors can see the change.

```text
DATE:
PAGE:
WHAT CHANGED:
CAN VISITORS SEE IT: yes / no
BACKUP NAME:
CODE VERSION (from Releases):
NOT SURE ABOUT:
```

## When Grant needs help from Adam

Send three things: the newest entry in the change log, a screenshot, and one sentence about what looks wrong. That's enough for Adam's Claude to find the change and undo it.
