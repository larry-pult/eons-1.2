# Eons · Nacre

What might life on another world look like from ground level?

Nacre is a small, playable prototype of an alien ecosystem. Most of the archipelago can be explored in **10–20 minutes**. The whole world runs in one HTML file.

[**Play in your browser ↗**](https://larry-pult.github.io/eons-1.2/) &nbsp; · &nbsp; [Illustrated encyclopedia](encyclopedia/README.md) &nbsp; · &nbsp; [Atlas](docs/field-guide.md) &nbsp; · &nbsp; [Field observations](observations/README.md) &nbsp; · &nbsp; [GitHub repository](https://github.com/larry-pult/eons-1.2)

[![The opening view of Nacre. A long-legged animal stands in golden grass under a ringed planet at sunset.](assets/main-menu.jpg)](https://larry-pult.github.io/eons-1.2/)

*1.2.3.3 · Desktop browser with WebGL 2 · [Controls](docs/controls.md) · Works offline*

At Sunfall, the sun waits just above the mountains. The [Grove Strider](encyclopedia/terrestrial/grove-strider.md) in the foreground is free to leave.

The animals go about their lives even on the title screen. By the time the last colour drains from the sky, the shore has begun to shine.

## A field guide to Nacre

| [![A Bellback at a golden husk](assets/thumbs/bellback.jpg)](encyclopedia/README.md) | [![The western canyon from above](assets/divide.jpg)](docs/field-guide.md) | [![A Veiljack gaining on a Wicktail](assets/closest.jpg)](observations/README.md) |
| :---: | :---: | :---: |
| [**Encyclopedia**](encyclopedia/README.md) | [**Atlas**](docs/field-guide.md) | [**Field observations**](observations/README.md) |
| 21 illustrated entries. What opens the fruit that a Wicktail carries home? | 18 landings on a relief map. Where does the glowing garden go at high tide? | Five photo stories. Which of the seven Wicktails is the hunter following? |

A [side-by-side size comparison](encyclopedia/scale.md) puts the largest animals on one ruler. The [food web](encyclopedia/connections.md) explains how two animals can share a meal without ever meeting.

## The shore after dark

[![Blue and amber fliers crowded around glowing purple fans, with a luminous forest on the far bank.](assets/night-garden.jpg)](observations/gloaming.md)

Two kinds of light move across [Gloaming](docs/field-guide.md#the-tidal-gardens). One travels from plant to plant as neighbouring [tide harps](encyclopedia/flora/tide-harp.md) release nectar. The other takes wing. A [Needlewing](encyclopedia/aerial/needlewing.md) lights up when it drinks.

From a distance the whole reef can seem to flash at once. A falling tide exposes many harps together. How much of the pattern would survive if the plants lost their connections?

[One harp, five seconds, four versions of the same shore.](research/reef/README.md)

## Eleven metres of grass

[![A purple predator approaches from the left. A woven nest stands between it and a cluster of small turquoise animals.](assets/stalking.jpg)](observations/amber-run.md)

A [Veiljack](encyclopedia/terrestrial/veiljack.md) has picked out one [Wicktail](encyclopedia/terrestrial/wicktail.md) in the crowd. The little blue animals have gathered beside their [brood loom](encyclopedia/terrestrial/brood-loom.md). Behind it, a [Bellback](encyclopedia/terrestrial/bellback.md) is almost tall enough to hide the lot of them.

[Three and a half seconds later](observations/amber-run.md), the two runners are well clear of the loom. A few seconds more and another Wicktail is already [on the way home with fruit](observations/one-journey.md).

| [![A blue Wicktail with a single amber load.](assets/carry.jpg)](observations/one-journey.md) | [![A small turquoise skipper among flowers.](assets/skipper.jpg)](encyclopedia/terrestrial/skipper.md) |
| :---: | :---: |
| [A delivery in progress](observations/one-journey.md) | [A neighbour in the grass](encyclopedia/terrestrial/skipper.md) |

## A zoo with the gates shut

One inspiration for Eons is a particular way of playing *Zoo Tycoon 2*. It begins by closing the entrance.

With the visitors gone, the whole park can become one continuous habitat. A river can meander across the map. Trees can grow thick enough to hide the animals. A stretch of open grass can separate the water from the shelter of the woods. The pleasure is in terraforming a place that looks as though it could have been there long before the zoo.

Then the animals are released together. They wander, reproduce and prey on one another. For a while the most interesting thing to do is leave the terrain alone.

[![Low aerial view of the central plain. Dinosaurs cast long shadows between a pink forest, a stone arch and the beach.](assets/over-the-garden.jpg)](docs/field-guide.md#the-central-plain)

From above, the person who made the river knows every bend. On foot, the same person can lose sight of an entire herd behind a rise that took a few seconds to sculpt. The terrain is familiar. What might come over the hill is still a surprise.

Nacre starts at that moment, with the landscape already formed. From the air, a flight across the [whole archipelago](assets/README.md#the-archipelago) is short. On the ground, a few metres between a fruiting plant and a nest can fill [an entire observation](observations/one-journey.md).

## A familiar way to move on an unfamiliar planet

*Spore* made a different part of the idea compelling. A handful of changes to a creature's proportions could suggest a whole way of life. A mouth low to the ground invited one guess about its diet. Eyes high on stalks invited another about what it could see through the grass. Much of the pleasure came in seeing how such an improbable body would manage to walk.

In Nacre, the colours make an animal easy to pick out. Its movements give the first clues to its behaviour. A [Grove Strider](encyclopedia/terrestrial/grove-strider.md) carries an enormous orange sail, but the small shift of weight before a foot comes up is familiar. A [Veiljack](encyclopedia/terrestrial/veiljack.md) wears a bright fan around its neck. The moment it opens gives away the start of a sprint.

The same idea works at a distance. Against an empty sky a flying whale could be almost any size. A wingtip passing close to a mountainside gives the eye something to measure it against.

[![Distant Crown Sailers cross a gap between the peaks above a stone arch in morning sunlight.](assets/procession.jpg)](encyclopedia/aerial/crown-sailer.md)

Moving two [Crown Sailers](encyclopedia/aerial/crown-sailer.md) closer to the mountains for a better view changed the number of Wicktails alive a tide later. The clue was [a shared sequence of random numbers](research/sailers/README.md).

## How the world was built

Sometimes a rule came first and the surprise was where it led. Sometimes the starting point was a sight worth seeing, like a wave of light crossing a reef. The design then worked backwards to the smallest set of local interactions that might produce it. [Field notes](docs/field-notes.md) trace that process. [Experiments](research/README.md) revisit specific moments with one condition changed.

[`index.html`](index.html) contains the terrain, creatures, simulation, shaders and synthesised sound. It opens locally without a build step or server. The [source guide](docs/source-guide.md) follows a frame through the file. The [photographs](assets/README.md) and [reproduction tools](tests/README.md) live alongside it.
