[Research](../README.md) / Crown Sailers · 1.2.3.3

# The whale and the random number

Two Crown Sailers were moved nearer the mountains to improve the view. A population check then returned a different number of Wicktails. The feeding and reproduction rules had stayed the same. How could the two changes be connected?

[![Crown Sailers at the western fault](../../assets/fault.jpg)](../../encyclopedia/aerial/crown-sailer.md)

## Change only the launch position

The test started at Amber Run with fixed daylight. It ran for one tide of 228 seconds. The comparison branch put the two adults back at their earlier coordinates while retaining their current headings. Smaller fliers, land animals and harps all started from the same configuration.

| First recorded difference | Elapsed time |
| --- | ---: |
| State of the random generator for flight | 0.2 s |
| Decision timer of the first small flier in the array | 0.8 s |
| Total sips by small fliers and total nectar on the reef | 1.5 s |
| Sum of eastward coordinates of living Wicktails | 25.9 s |
| Number of living Wicktails | 42.0 s |

These are first differences in the **measured quantities**. The coordinate sum can detect a divergence without identifying the animal responsible.

## Where the connection enters the code

A free-ranging Sailer scores potential destinations. Each qualifying destination uses a random draw. A different starting position puts a different set of destinations within range. The stream advances by a different number of draws.

Small nectar feeders take their decision times from that same stream. The timing of their visits changes how much nectar remains. Wicktails also seek nectar, and their choice of a food source depends partly on the supply at each harp.

The first link in that chain is a property of the implementation. The later competition for nectar is a rule of the world. Observing the two endpoints alone could easily suggest a stronger ecological relationship than the evidence warrants.

## Hold the stream fixed

The probe recorded the random generator state on every tick immediately after the last Sailer moved. In a third run it retained the displaced Sailers, then restored the recorded state **before the first small flier moved** on each tick.

| Run | Wicktails at 228 s |
| --- | ---: |
| Current positions and headings | 150 |
| Earlier positions, current headings | 166 |
| Earlier positions, current headings, matched random stream | 150 |
| Earlier positions and earlier headings | 151 |

The controlled run matched the reference in every monitored quantity through the tide. At the endpoint, serialized land state, the saved reef fields and all nectar foragers also matched exactly.

One group still differed. Formation fliers explicitly scatter around nearby giants in `sweepAir`. They could still see the whales.

This comparison isolates a cause in one run. It gives no general estimate of how many Wicktails a whale supports. A useful further experiment would give each animal its own stream and ask which dependencies survive across starting conditions.

[Four-run probe](../../tests/sailers.js) · [Recorded output](trace.txt) · [Source guide](../../docs/source-guide.md)

[The view from the mountains](../../assets/README.md#morning-on-the-divide) · [Crown Sailer](../../encyclopedia/aerial/crown-sailer.md)
