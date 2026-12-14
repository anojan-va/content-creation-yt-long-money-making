# The What-If formula

A What-If reel answers one impossible question with a chain of consequences that escalate in time and scale. 25–45 seconds, one narrator, one idea.

## Structure (≈30 s)
| Beat | Time | Job | Example (Moon disappears) |
|---|---|---|---|
| **Hook** | 0–2.5 s | The question, as a dramatic event on screen | "What if the Moon suddenly disappeared?" (Moon shatters) |
| **First effect** | 2.5–5 s | The immediate, relatable change | "At first, the night just gets darker." |
| **Escalation 1** | 5–8 s | A number the viewer didn't know | "But the tides would shrink by about two thirds." |
| **Escalation 2** | 8–12 s | Life / people affected | "Coastal life that depends on them would start to collapse." |
| **Big turn** | 12–16 s | The planet-scale mechanism | "Without the Moon holding it steady, Earth's tilt begins to wobble." |
| **Time jump** | 16–21 s | Deep time, extremes, contrast cuts | "Over millions of years, seasons could swing from scorching to frozen." |
| **Payoff** | 21–25 s | Why this matters / the reframing | "So the Moon isn't just pretty. It keeps our planet stable." |
| **CTA** | last 2–4 s | Follow / part 2 / comment | "Follow for more What Ifs." |

Rules:
- **Line length:** 6–12 words per line, one idea per line. Short words. Spoken numbers ("about two thirds", "seventy percent").
- **Time markers** carry the escalation: "In the first second… After a day… A year later… Millions of years later…". Each marker gets a `chip` or `stamp` on screen.
- **Contrast pairs** cut hard (scorching → frozen, silence → explosion).
- **Hedge honestly** where science is uncertain: "could", "about", "scientists think". Never present speculation as fact; never invent precise figures.
- **Hook title** = the question shortened to ≤ 3 lines: `WHAT IF` / subject / highlighted verb (`config.compose.hook`).
- **CTA** is the last line; the finisher shows the end card automatically when it contains "follow", "subscribe" or "part 2".

## Script file
`input/script.txt`, one beat per line:
```
NARRATOR: What if the Moon suddenly disappeared?
NARRATOR: At first, the night just gets darker.
…
NARRATOR: Follow for more What Ifs.
```
Optional emotion tags work with ElevenLabs/espeak (`NARRATOR (excited): …`). A `---` line adds a longer pause (scene break).

## Visual mapping cheatsheet
| Claim type | 3D picture | 2D label |
|---|---|---|
| Space event | `spaceStage` + `earth/moon/sun/planet`, `debris`, `shockwave` | `callout` on the object (`toScreen`) |
| Number / percent | the thing changing (sea level dropping, axis tilting) | `counter`, `meterBar` |
| Time passing | sky colour change, `stamp('YEAR 1,000')`, fast spin | `chip('DAY 1')`, `steps([...])` |
| Danger / collapse | `smoke`, `fire`, `precip('ash')`, red `apocalypse` sky | `banner('WARNING …')`, `flash`, `glitch` |
| Scale (big/small) | camera pull-back from ground to orbit | `label3D` in space, `reticle` |
| Life on Earth | ground stage + `city`, `terrain`, coral/trees made of primitives, stick figures (`figure3D`) | `kinetic` word |

## Topic bank (all work with the built-in worlds)
Space: the Moon disappeared · the Sun vanished for 8 minutes · Earth stopped spinning · Earth had rings like Saturn · Earth had two Moons · a black hole passed by · Jupiter became a star · the Sun became a red giant · an asteroid hit the ocean · the Moon was twice as close.
Planet: there was no oxygen for 5 seconds · all ice melted · Earth was 10% smaller · there were no clouds · a supervolcano erupted · oceans dried up · it rained for a year · Earth's core cooled.
Life/people: all insects disappeared · humans could breathe underwater · everyone jumped at once · the internet went down for a week · there was no gravity for 1 minute.

**Fact-check viral topics.** Many popular What-If claims are exaggerated or false (e.g. the "no oxygen for 5 seconds → concrete crumbles, ears burst" list). Before writing, separate what is well established from what is speculative, keep the well-established core, hedge the rest ("some scientists think…"), and drop anything you can't support. For "What if there was no oxygen?" a defensible chain is: fires go out instantly (`fire` → `smoke`) → people lose consciousness within seconds-to-minutes (stick figures, `chip('15 SECONDS')`) → the ozone layer (made of oxygen) is gone, so far more UV reaches the ground (`groundStage` with a harsh white sky, `banner('UV WARNING')`) → a big share of Earth's crust is oxygen bound in rock, so a planet "without oxygen" isn't really possible (payoff).
