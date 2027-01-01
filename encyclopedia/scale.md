[Nacre](../README.md) / [Encyclopedia](README.md) / Relative size

# How big is a flying whale?

The [Crown Sailer](aerial/crown-sailer.md) in the plate would reach past the [Grove Strider](terrestrial/grove-strider.md) by about ten metres if their noses were level. Seen alone against the sky, the same animal can be surprisingly hard to size.

![Side silhouettes with horizontal rulers. At the same scale a Tideweaver spans 42.1 m, Crown Sailer 32.5 m, Grove Strider 22.0 m and Ridgejaw 17.6 m. The lower group is enlarged four times. Bellback spans 5.5 m, Veiljack 5.9 m, Wicktail 2.6 m and Needlewing 0.9 m.](../assets/scale.png)

The lower group is enlarged **four times**. The ruler measures the full horizontal extent of each silhouette, including feelers and tails. These are particular individuals at the start of one run. A [Tideweaver](marine/tideweaver.md) bends, a [Veiljack](terrestrial/veiljack.md) carries a long tail, and a [Needlewing](aerial/needlewing.md) viewed side-on hides much of its wingspan.

<details>
<summary>How the measurements were made</summary>

The [plate script](../tests/profiles.cjs) makes a temporary copy of the renderer. It substitutes an orthographic projection and a flat white surface for the normal perspective and shading. The [pose selection](../tests/profiles.js) keeps one model at a time, including its articulated legs where applicable. The occupied pixel width divided by the pixels per metre gives the projected extent, rounded to 0.1 m. The Tideweaver includes submerged geometry. The regular inspector uses a separate nominal length for that animal.

</details>

[All eight in their habitats](README.md) · [Morning above the canyon](../assets/README.md#morning-on-the-divide)
