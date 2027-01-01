[Research](../README.md) / Wicktails · 1.2.3.3

# More animals, fewer occupied districts

A tide after fruit started ripening again, the island had gained Wicktails in five of six runs. In **all six**, more districts had lost their last resident.

![Mean Wicktail numbers and counts of empty districts over three tides. The orange population begins to recover while the orange count of empty districts continues to climb.](counts.png)

Lines show means. The bands span the lowest and highest observed values across six starting conditions. The shaded interval is the middle tide, when new fruit stopped ripening in the experimental runs.

## The comparison

Each pair started in daylight at Amber Run. The two members shared a starting population, tide phase and district state. Across pairs, the initialization variant changes both the tide phase and the starting ecology.

After 228 simulated seconds, one member of each pair lost new fruit growth for a full tide. Existing pulp remained available. At 456 seconds, ripening resumed. Each run continued through 684 seconds. The experiment counted living Wicktails every six seconds. A travelling animal counts toward the island population and has no district of residence until it arrives.

| Seconds | Daylight control | Temporary shortage | Empty districts in shortage branch |
| ---: | ---: | ---: | ---: |
| 0 | 158.0 | 158.0 | 0.0 |
| 228 | 163.5 | 163.5 | 0.0 |
| 456 | 198.0 | 60.5 | 6.5 |
| 684 | 185.2 | 70.7 | 11.7 |

All entries are means. There are 24 districts. The two branches match at every sampled time through 228 seconds. The controls have residents in every district at the four boundaries shown.

## Where the extra animals were

The count at the end of the shortage was 363 across six islands. One tide later it was 424. To locate that gain of 61, each district in each run can be classified by whether it had residents at the two endpoints.

| Residents at 456 s | Residents at 684 s | District and run pairs | Net change |
| --- | --- | ---: | ---: |
| Present | Present | 69 | +121 |
| Present | Absent | 36 | −63 |
| Absent | Present | 5 | +10 |
| Absent | Absent | 34 | 0 |

Residents gained 68 in total. Travellers fell from 33 to 26, leaving the observed gain of 61. The rise came mostly from districts occupied at both boundaries. Meanwhile, 36 districts went empty and only five moved in the other direction.

The paired observations cannot tell whether a particular district was continuously occupied between censuses. They also cannot separate births from immigration. A single rising population curve would hide how unevenly the recovery was distributed.

## Two districts through a shortage

The contrast between Lantern Bank and The Crown is already visible in [the first shortage](data/shade-0.csv) and [its control](data/day-0.csv). By the last sample, Lantern Bank had residents in all six shortage runs and The Crown had none. A next experiment could vary access to the reef while holding the landscape and initial tide phase fixed.

<details>
<summary>All twelve censuses, paired by starting condition</summary>

| Start | Daylight control | Fruit shortage |
| ---: | --- | --- |
| 0 | [Day 0](data/day-0.csv) | [Shade 0](data/shade-0.csv) |
| 1 | [Day 1](data/day-1.csv) | [Shade 1](data/shade-1.csv) |
| 2 | [Day 2](data/day-2.csv) | [Shade 2](data/shade-2.csv) |
| 3 | [Day 3](data/day-3.csv) | [Shade 3](data/shade-3.csv) |
| 4 | [Day 4](data/day-4.csv) | [Shade 4](data/shade-4.csv) |
| 5 | [Day 5](data/day-5.csv) | [Shade 5](data/shade-5.csv) |

</details>

[Sampling code](../../tests/districts.js) · [Figure and accounting](../figures.py) · [Verification](../../tests/check_data.py)

[One delivery](../../observations/one-journey.md) · [Brood loom](../../encyclopedia/terrestrial/brood-loom.md)
