# Making a claymation film the fast way

You asked how the Dave film came together so quickly. The trick is that Claude runs Higgsfield directly. You stay in one conversation, and Claude makes the pictures, the moving scenes and the voice, then puts them together. No jumping between tools.

## One-time setup

1. Get a Higgsfield account. It runs on credits. The Dave film used about 473. Your 37-second film used about 127.
2. In Claude, open your connectors and add Higgsfield.
3. Ask Claude, "What's my Higgsfield balance?" If it answers, you're connected.

## The recipe

1. **Script.** About 200 words for 80 to 90 seconds, in 8 short scenes. One idea in each.
2. **Cast and sets first.** Make one still picture of each character and place before any motion. Reuse those same pictures in every scene. That's what keeps Dave looking like Dave.
3. **One moving scene per script line,** about 10 seconds each, starting from those stills.
4. **Voice.** Record it yourself. Your conviction comes through in a way an AI voice doesn't. Use an AI voice only as a stand-in while you edit.
5. **Put it together.** Fit each scene to the voice, then add captions and the end card.

Ask Claude to show you the stills before it makes any video. Stills are cheap to redo and video isn't.

## What we used

- Higgsfield's `/faceless-video` recipe
- Stills: `seedream_5_5`
- Moving scenes: `minimax_h3`, 10 seconds each
- Stand-in voice: `text2speech_v2` with an ElevenLabs voice. Send it plain words only. It read stage directions out loud.

These names change as new versions come out, so ask Claude to check what's current.

## A prompt to start with

> Use my Higgsfield connection to make a claymation explainer film, about 90 seconds, widescreen. Use the /faceless-video recipe. Style: handmade clay figures in paper and cardboard sets, warm light, navy, cream and gold, with one glowing blue line running through every scene. Here is my script: [paste it]. First show me still pictures of the characters and sets, and tell me what it will cost. Don't make any video until I approve them.

## The Dave film

84 seconds, for believers.

- [With captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/f4e3957d-9858-432e-bbea-8fcd3025a87f.mp4)
- [Without captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/ab74339d-0d24-470f-b5d7-dc5a38290fb8.mp4)

For the website, download the film and upload the file to Squarespace, in the Video block on the home page. It has to play right there on the page. Don't link to the addresses above from the site, and don't use a YouTube copy there. The steps are in the [setup guide](squarespace-setup.md#the-meet-dave-film).

### Script, ready for Grant to record

1. Every Sunday, the pastor preaches truth. In the third row, Dave takes in every word, then walks out and tells nobody.
2. Monday morning, a coworker corners him with something that pastor once said, twisted out of context, and asks if he believes it.
3. Dave believes there is a good answer somewhere, but nobody ever helped him practice, so he chuckles nervously and changes the subject.
4. That question follows him home, and as the weeks go by, doubt grows louder, until Dave wonders if any of it is true.
5. Ready to Tell Ministries shows ordinary believers a better way to talk about Jesus, without guilt, or a script, or a sales pitch.
6. In one Saturday workshop, they discover the voice God gave them, write their own story, and practice sharing the gospel out loud.
7. They learn to spot Blue Line moments, when a guarded heart turns curious, while books and a daily devotional keep them growing.
8. So when Monday comes again, Dave leans in and shares what Jesus did for him, because now, he is ready to tell.

End card: Be ready to tell your story. rd2tell.com

## The God Gave You a Story film

37 seconds, in Grant's own voice, made December 23, 2026. It uses the same Dave, coworker and sets.

- [With captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/55ae7ca5-1ae2-4cb9-999a-443309308a48.mp4)
- [Without captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/6c833453-7521-40ac-adbb-260846f74dc6.mp4)

On the website it goes in the `film-2` section, just above the doors. The steps are in the [setup guide](squarespace-setup.md#the-god-gave-you-a-story-film).

### What Grant says

God gave you a story. Are you ready to tell it? Because one day someone will ask. You don't need a script. Dave wasn't ready either. In one Saturday morning, find your voice, write your story, spot the moment a heart opens, and practice with friends. Then keep growing with books and tools to help you share your faith, one conversation at a time. Ready to tell. Find your next step at rd2tell.com.

### What worked, for next time

- **Start with the voice.** A phone voice memo was enough. The pictures were cut to fit Grant's pauses, so his pacing never changed.
- **One still for each shot,** then one 4 to 9 second moving scene from each still. It cost far less than the first film.
- **Hold the last picture** until the voice finishes, then about two seconds more.
- **Show the web address** while it's being said. Add words like that after the scene is made. Don't ask the video tool to draw them.
- **Check the blue line's color.** Two scenes drifted toward teal and had to be corrected to `#2F86F6`.

## The film for pastors

84 seconds, made December 29, 2026 from the script Grant sent, with a few added lines. It uses the same Dave, coworker, pastor and sets. **The narrator is a stand-in, the same voice as Meet Dave. Grant should record it.**

- [With captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/9fe10cdf-fe6a-4076-b76c-ac6027377391.mp4)
- [Without captions](https://d2ol7oe51mr4n9.cloudfront.net/user_3F3Z1clvM8Xns6BiT8SHSJYLRJq/45d12d62-8391-44ce-bbff-9b182eef94cd.mp4)

On the website it goes on the Workshops page, right after the top section. The steps are in the [setup guide](squarespace-setup.md#the-film-for-pastors).

### Script, ready for Grant to record

1. Pastor, every Sunday, you preach the gospel. Someone like Dave is in the third row, taking in every word.
2. Then on Monday, a coworker leans over and asks him what he believes.
3. Dave loves Jesus. He just doesn't know how to begin. So he smiles, changes the subject, and the moment is gone.
4. He isn't ashamed. Nobody ever helped him practice.
5. How many Daves are in your church?
6. Ephesians 4 calls us to equip the saints. That's why we built the Everyday Evangelism Workshop.
7. In one Saturday morning, your people find the voice God gave them. They write their story, and the gospel, in their own words. They learn to spot the moment a heart opens. And they practice out loud, with friends. No script. No guilt. No sales pitch.
8. At one recent workshop, the number who felt confident sharing their faith went from 32 percent to 96.
9. And you won't carry it alone. I'm there for you and your leaders, long after Saturday.
10. So the next time someone asks, Dave doesn't change the subject. He leans in. He's ready to tell.
11. Bring the Everyday Evangelism Workshop to your church. Find out how at rd2tell.com.

### What worked, for next time

- **Look at every still before making any motion.** Six of the nineteen needed a second try: a frown, an extra pastor, an arm in the wrong place. A still costs about 1.5 credits. A moving scene costs about 2 credits a second.
- **If a scene is refused twice for no clear reason,** change the picture, not just the words.
- **The blue line still drifts toward teal** once it moves. Plan on correcting the color afterward.

