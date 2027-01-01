[Research](../README.md) / Historical encounter · 1.2.2

# The third animal in the chase

A Veiljack was pursuing Wicktail 069 at the Leeward Scar. By 3.5 seconds the prey was already fleeing. Without intervention it was caught at 4.1 seconds. An alarm at 3.8 seconds saved it.

A head start sounds like a good explanation. The following experiment tested it.

## Change one participant

A snapshot at 3.8 seconds supplied two states, one immediately before an alarm and one immediately after it. The diagnostic replay could copy one animal's entire state from one branch into the other.

| State used for the replay | Wicktail 069 at 4.1 s |
| --- | --- |
| No alarm | Caught |
| Whole group alerted | Escaped |
| Only Wicktail 069 alerted | Caught |
| Everyone except Wicktail 069 alerted | Escaped |
| Only Bellback 062 alerted | Escaped |
| Everyone except Bellback 062 alerted | Caught |

A nearby grazer had moved slightly differently. At the contact check the reconstructed gap went from about 19.6 millimetres inside the hunter's reach to 0.5 millimetres outside it. The recorded geometry is consistent with the Wicktail steering around the Bellback. No rescue objective was involved.

The state substitutions establish that this Bellback's response was sufficient for the immediate escape in this snapshot. They do not isolate one particular field in its state. The margin was tiny relative to the distance travelled in a tenth of a second.

## The cost of counting only kills

Moving the alarm in tenths of a second changed which Wicktail Veiljack 071 eventually caught.

| Alarm time | Victim | Time of catch |
| ---: | ---: | ---: |
| 3.4 s | 067 | 20.7 s |
| 3.5 s | 068 | 40.1 s |
| 3.6 s | 066 | 38.7 s |
| 3.7 s | 070 | 29.7 s |
| 3.8 s | 064 | 46.9 s |
| 3.9 s | 069 | 4.1 s |

One hunter, one catch per branch, six different victims. Counting the original prey alone would have hidden what happened to its neighbors.

## Archive

The [timing sweep](inquiry.txt) and [state comparisons](causal.out) are original console traces. The probes [inquiry.js](inquiry.js) and [causal2.js](causal2.js) document the interventions. The final “0 checks OK” reports the harness assertion count. These probes printed observations for analysis and contained no automated assertions.

The historical HTML had SHA-256 `7ed61a94707feb373355d3768ba139ea4ec68174ba428027282838d92bae0841`. The repository ships the current build only. Animal identities, terrain and timing have changed. A new visit to Amber Run will not recreate this particular chase.

[A different chase in 1.2.3.3](../../observations/amber-run.md) · [Veiljack](../../encyclopedia/terrestrial/veiljack.md)
