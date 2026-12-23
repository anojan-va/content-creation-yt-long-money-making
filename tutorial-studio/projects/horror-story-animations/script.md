# How to Make Viral Horror Story Animations with Claude for FREE (Free Skill)

<!--
v2 (23 Dec): rewritten so it doesn't follow the video 2/3 template (hook → showcase → "made by Claude" → trap → need → Step 1…6 → result → missing → recap).
New spine: the video follows the story itself. Chapters are named after what happens in the story, not "Step N".
Human moment (real, reproducible): the same "write me a scary story" prompt run 4 times gave "The Baby Monitor" 4 times
  (proof: assets/proof/README.md + story_1..4.txt). Show the four on screen.
LENS: generic prompts give everyone the same horror story; human detail + hiding the monster makes it scary AND keeps it monetized.
LAST LINE (written first): "The scariest thing in a horror story is the thing you don't show. And that's exactly what keeps it monetized."
OPEN LOOPS: (1) "so I asked differently" → the prompt chapter; (2) "the moment it turned wasn't the closet" → paid off in "hide";
  (3) "does YouTube even pay for this?" → ads chapter; (4) the four baby monitors → called back in the last chapter.
Beats (but / therefore):
  asked Claude for a scary story 4 times BUT got the same story 4 times → THEREFORE ask differently (the story)
  the story works BUT why? not the closet, the neighbour → THEREFORE the prompt that made it (6 beats + one detail only you know)
  great story on paper BUT a normal read flattens it → THEREFORE read it like a secret
  voice is right BUT pictures can ruin it by showing too much → THEREFORE the camera never opens the closet
  hiding things means dark frames BUT dark turns to mud on a phone → THEREFORE check every frame before rendering
  frames read BUT music everywhere kills the scare → THEREFORE silence before the hit, then render
  finished BUT does YouTube pay for horror, and what about those four baby monitors? → THEREFORE the ad rules + originality → last line
No phrases reused from videos 1–3. [[…]] = fill in from the real build.
-->

## cold | I asked for a scary story four times
<!-- VISUAL (0:00): a terminal, the prompt typed for real: "Write a short scary story for a YouTube horror animation". Four outputs stack up,
     each titled "The Baby Monitor"; the names "Daniel" highlight one by one. Nothing graphic in the first 7 s. -->
I asked Claude for a short scary story.
Then I asked again. And again. Four times.
And four times, I got a story called The Baby Monitor.
Same crackle on the monitor. Same whisper. Same twist.
Three of the four even had a dad called Daniel.
That's what most AI horror channels are uploading right now.
The same story, wearing a different coat.
So I asked differently.
This is what came back. Watch this.

## story | The Second Knock
<!-- SHOWCASE (≈75 s, 16:9): "The Second Knock", original, made with make-2d-video (midnight style, night grade), with its own slower
     narrator voice and its own sound. No tutorial voice over it. Story narration (voiced separately): -->
<!--
I live alone, on the fourth floor of an old building. The kind where the heating clanks all night.
Last winter, at twenty to five in the morning, someone knocked on my door.
Three slow knocks.
I looked through the peephole. The hallway light was on. Nobody was there.
I told myself it was the pipes. I went back to bed.
Then it happened again.
Three slow knocks.
But not from the front door.
From inside my closet. The one that never quite shuts.
I didn't move.
I called the woman who lives below me, Mrs. Ortiz. She's always awake. I can hear her television through the floor.
She picked up on the first ring.
And before I could say a word, she whispered: "Don't open it."
"It knocked on my closet too. The night before my husband went missing."
I sat against the wall until the sun came up.
Then I opened the closet.
It was empty.
Except for the inside of the door.
Three small handprints. At the height of a child.
I don't have children.
-->

## turn | The moment it turned
Did you catch the moment it turned?
It wasn't the closet.
It was Mrs. Ortiz, picking up on the first ring. Like she'd been waiting for the call.
That one line does more work than any monster could.
And no "write me a scary story" prompt is going to hand it to you.
Claude animated every frame of that, for free. The rooms, the shadows, the slow push on the closet door.
And this kind of video has a huge audience.
One animated horror compilation on YouTube has over seven million views. Another one has over a million.
People put these on at night and watch for hours.
But if you upload the baby monitor story, so does everyone else.
So I'll show you exactly what I asked for, how it was animated, and the one thing YouTube is strict about with horror.

## setup | Setup, out of the way
<!-- VISUAL: the claude terminal, fast; doctor check lines; the test render. Keep it brisk. -->
Quick setup first, so we can get to the good part.
It runs in Claude Code.
The skill is a free 2D animation studio. The link's in the description.
Add it as a plugin, then just tell Claude, install the 2D studio.
It copies everything into your folder, checks your computer, and fixes anything that's missing.
In the background it uses free tools like Node and FFmpeg, but you never touch them.
No drawing, no animation app, no code to write.

## prompt | What I actually asked for
<!-- VISUAL: the real prompt in the terminal; then the six beats light up over frames of the story. -->
So here's what I asked for instead.
Not a scary story. A shape.
First, start somewhere ordinary, and be exact about it. A fourth floor. Heating that clanks all night.
Then something small goes wrong. Three knocks, and an empty hallway.
Then the character talks themselves out of it. It's the pipes.
Then it comes back, closer. Inside the closet.
Then someone else confirms it, and that's where Mrs. Ortiz comes in.
And last, one image. No explanation. Just the handprints.
Here's my honest tip.
Give Claude one detail it would never come up with on its own.
A closet that never quite shuts. A neighbour whose television you can hear through the floor.
Small, boring, real things. That's what makes a listener believe you.
Oh, and one more thing I noticed.
Two of those four baby monitor stories started at two thirteen in the morning.
My first draft of this one did too.
So I moved it to twenty to five. It's a small change. But it stopped sounding like everyone else.

## read | Reading it like a secret
Next, the voice.
You can use the free narrator voice built into the skill, or record yourself on your phone.
Either way, don't perform it.
Read it quietly, a little slower than feels natural, like you're telling someone a secret at night.
And leave gaps.
After, three slow knocks, wait a full second before the next line.
That silence is where the listener gets scared.
Claude then matches every word to the timeline, so each picture changes right on its word.

## hide | The camera never opens the closet
<!-- VISUAL: the shot list; the closet shot is the door only. Mrs. Ortiz is a phone and a dark window, never a face. -->
Now the pictures, and the rule I care about most.
You never see what's knocking.
Claude turns every line into a shot, and I told it what to keep off screen.
When the knocking moves into the closet, the camera stays on the door.
When Mrs. Ortiz whispers, all you see is a phone screen, and a dark window.
The handprints are the only thing the camera shows clearly. And they're small.
Whatever you'd draw for the monster, your viewer will imagine something worse.
Let them.

## dark | When dark turns to mud
Here's the catch with hiding things.
Your frames get dark.
And on a phone screen at night, a dark frame can just turn into a black rectangle.
So before anything renders, Claude lays out a still from every shot on one sheet, and checks them.
[[REAL FIX from the contact sheet of "The Second Knock", e.g. "On this story, the hallway was so dark the door disappeared, so it added a thin line of light under it."]]
Fixing that on a still takes seconds.
Finding it after a full render costs you the whole render.

## silence | The loudest part is silence
Then the sound.
And honestly, horror sound is mostly about taking things away.
There's a low hum under the whole story.
Right before Mrs. Ortiz picks up, the music stops completely.
Then one sound, on one word.
The skill mixes your voice, the music and the effects, then renders every frame.
On a laptop, that's a good time to make a cup of tea.

## ads | Does YouTube even pay for horror?
<!-- VISUAL: YouTube Help page capture (answer/6162278), highlight sweeps on each quoted line; then the four baby monitors again. -->
So, does YouTube actually pay for this?
Yes. But it's strict about a few things.
Its advertiser guidelines say dramatized violence can still get full ads.
But a video that focuses on blood and gore can get no ads at all.
And graphic violence in your thumbnail, or in the first seven seconds, can cost you the ads too.
Notice something?
The rule that keeps your ads is the same rule that makes the story scary.
Then there's the other problem. Those four baby monitors.
YouTube's monetization rules call this out by name: mass-produced, repetitive content.
And a channel full of stories that anyone could get from the same prompt is exactly that.
The same goes for reading out someone else's story from Reddit. That story is theirs, not yours.
So, write your own story. Put your own small details in it. And don't call it true if it isn't.

## end | One closet, not four baby monitors
So that's the whole thing.
One shape for the story. One detail only you would think of.
A quiet voice, a camera that looks away, and one sound in the silence.
The scariest thing in a horror story is the thing you don't show.
And that's exactly what keeps it monetized.
