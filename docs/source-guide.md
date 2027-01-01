[Eons](../README.md) / Source guide

# Reading one frame of Nacre

The playable file is the source. [Open it on GitHub](../index.html) or search the file in a text editor. Line references below are for **1.2.3.3**. Function names are useful landmarks after an edit.

## The clock

[`loop`](../index.html#L7805) advances the world and draws a frame. [`advance`](../index.html#L5468) separates time spent looking around from simulated time. The camera can move while the animals are paused. The title view advances the world at 21% speed, with the solar angle held.

[`simulate`](../index.html#L5077) accumulates time and spends it in 0.1-second steps. Each step advances the tide, updates the reef, moves fliers, steps the land population and then updates the largest ground and marine animals. That order is observable. A flier can drink from a harp before a land animal evaluates the same resource. A population sample is taken every twenty steps.

## Follow one unit of food

The [feeding patch](../observations/gloaming.md) and a [delivery of fruit](../observations/one-journey.md) show different parts of this sequence. The two routes meet at the [loom](../encyclopedia/terrestrial/brood-loom.md).

1. [`runBeds`](../index.html#L2427) refreshes opening, wetness, reserve and queued arrivals. [`pulse`](../index.html#L2418) spends reserve and adds nectar.
2. [`photosite`](../index.html#L2746) scores nearby harps for a flying forager. [`stepFlight`](../index.html#L2819) deducts nectar on a successful visit.
3. [`chooseLand`](../index.html#L3387) compares targets for the land animals. A Wicktail can choose between exposed nectar, fruit pulp and other goals. A target encoded as `−2 − i` points into the harp array.
4. [`doContact`](../index.html#L3450) handles harvest and delivery separately. A load of nectar adds up to 1.3 units to a loom. Pulp adds up to 0.9. Storage is capped at 12.
5. [`stepLand`](../index.html#L3699) updates the district, charges upkeep and checks the conditions for a brood. The shared store links one animal's trip to later hatching.

The [visual food web](../encyclopedia/connections.md) shows which other animals can change the outcome. A very hungry carrier can also consume the cargo itself in [metabolism](../index.html#L3677).

## From terrain to a rendered frame

[`formCoast`](../index.html#L870) and [`ground`](../index.html#L924) supply the shared relief field. [`openPassages`](../index.html#L820) cuts routes through it. [`routeLand`](../index.html#L3120) handles local paths. [`migration`](../index.html#L3610) and [`travelLand`](../index.html#L3636) handle transfers between districts.

[`draw`](../index.html#L5337) prepares the visible subjects and lighting, draws a mirrored view, then draws the sky, solid scenery, water and luminous particles before the final pass. [`updateBeds`](../index.html#L2459) paints the light that falls on surrounding surfaces. [`drawMotes`](../index.html#L2510) also represents distant reef signals at distances where individual organs become hard to resolve.

[`earshot`](../index.html#L5952) samples the surroundings. [`makeAir`](../index.html#L5991) builds the Web Audio system. A sound reaching the observer can depend on distance and intervening terrain. The [listener test](../tests/listener.js) compares simulated histories with and without notifications.

## Replays and identity

[`markHistory`](../index.html#L5788) retains a rolling set of checkpoints. [`rewindEncounter`](../index.html#L5840) reconstructs a recent event from a checkpoint. [`snapshot`](../index.html#L5882) and [`restore`](../index.html#L5886) carry the camera, clock, animals and dynamic reef fields. The field book uses [`pin`](../index.html#L5919) to keep a chosen moment and [`goLive`](../index.html#L5939) to return.

An array slot can eventually be reused after a death. To follow a particular animal across a replay, check the individual's serial number as well as its slot. The [continuity test](../tests/continuity.js) checks identity, runs an encounter forward and compares the state after returning.

## Controls and photographs

[`land`](../index.html#L5383) separates starting over from relocating the observer. [`onKey`](../index.html#L7633) routes keyboard actions, [`startLook`](../index.html#L7699) requests mouse capture and [`moveCamera`](../index.html#L5417) integrates movement. The [photography notes](../assets/README.md) record the framing used for the gallery.

[Run a probe](../tests/README.md) · [Read the experiments](../research/README.md)
