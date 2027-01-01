[Research](../README.md) / Gloaming · 1.2.3.3

# One pulse, eleven lights

![Luminous tide harps in the shallows at Gloaming](../../assets/gloaming.jpg)

The tide exposes a whole patch of harps at once. That alone could explain a cluster of flashes. If the harps also pass a signal, interrupting the connections should change where a pulse travels.

<details>
<summary>Repeating the comparison on the shore</summary>

Press **3** for Gloaming, **P** to pause, **U** for a ready harp and **J** to save the moment. Leave the camera in place. Resume for five seconds and watch the nearby lights.

Use **L** to recall that same moment before each remaining trial. Recall pauses the clock. Try a pulse with **X**, then use **Mute links** in the inspector for the two disconnected trials. **P** releases time. The sound switch has no effect on these links.

</details>

## The recorded patch

The probe selected the first ready subject chosen by **U** at the instant of arrival. It counted distinct harps releasing within 12 metres of the subject, including the subject itself. That circle contained 39 harps.

| Five simulated seconds | No pulse | One pulse |
| --- | ---: | ---: |
| Links enabled | 0 | **11** |
| Links muted | 0 | **1** |

![Plan view of the eleven releases. The selected harp is amber. Arrows follow the recorded sender of each successful release.](wave.png)

The selected harp lit at time zero. Four neighbors followed between 0.8 and 1.2 seconds. The last release came at 2.9 seconds, about 7.8 metres from the origin. A direct link can span at most 6.5 metres. The last signal reached its destination through two intermediate harps.

## Why the wave stops

Wet harps build up a reserve. A sufficiently exposed harp can spend part of its reserve on light and nectar, then enters a cooldown. A neighbor receives a delayed attempt. Its condition **when the signal arrives** decides whether it responds. A chain can break across a connected reef.

The extra ten releases in this patch depended on the connections. Elsewhere, a well-charged harp can flash spontaneously. Muting the links also clears pending signals throughout the reef. The two unplucked branches help distinguish that effect from the pulse.

Hand timing can select a different starting patch. The game displays the number currently glowing, while the experiment also records how many have released since the start. Those quantities can differ as light fades.

[Probe](../../tests/reef.js) · [Release log](data/reef-events.csv) · [All four time series](data/reef-series.csv)

The event log uses zero-based internal harp IDs. The inspector adds one. Coordinates in the CSV are east and south of the selected harp. The figure plots north upward.

[Feeding at Gloaming](../../observations/gloaming.md) · [Tide harp](../../encyclopedia/flora/tide-harp.md)
