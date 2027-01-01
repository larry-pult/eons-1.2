[Eons](../README.md) / Tests

# Running the probes

The game needs only [index.html](../index.html). The tools here are optional. Run the commands below from the repository root. Generated files are ignored by Git. Run in a fresh working tree to preserve any previous local results.

## Check the published observations

Python 3 and its standard library are sufficient for this step.

```sh
python3 tests/check_data.py
```

This checks the [published CSV files](../research/README.md), including the census identities, the paired starts before the shortage and the counts of released harps. It does not run the simulation. To redraw the charts from those CSVs, install NumPy and Matplotlib and run `python3 research/figures.py`.

## Repeat an experiment

The native probes use Linux, Node.js, a C compiler, Mesa EGL and OpenGL ES 3. The renderer uses a small native bridge and a substitute DOM. Run only trusted local probes. They execute JavaScript inside the game closure with Node file access.

```sh
mkdir -p results tests/frames
cc -O2 -fPIC -shared tests/gl.c -o tests/gl.node -Wl,-l:libEGL.so.1 -Wl,-l:libGLESv2.so.2
export LP_NUM_THREADS=2
PROBE=tests/reef.js node tests/research.cjs p 256 144
PROBE=tests/sailers.js node tests/research.cjs p 256 144
CONDITION=shade SEED=0 PROBE=tests/districts.js node tests/research.cjs p 256 144
```

For the complete set of current studies, `sh tests/fieldwork.sh` compiles the bridge, runs the four reef branches, runs the Sailer comparison and records six paired three-tide trials. It compares the generated CSVs against the archive. The final check expects an exact match. If a different runtime yields a different trajectory, inspect the earliest differing tick before drawing conclusions from the endpoints. The [historical chase](../research/hunt/README.md) belongs to a different build.

## Check the game

`sh tests/repeat.sh` builds the native bridge and runs the standard probes. `sh tests/repeat.sh all` also runs the longer population trials and summarizes them. The longer suite includes fixed light conditions, changing light and a temporary fruit shortage. The district experiment above uses a separate sampler with finer geographic detail.

| Probe | What it examines |
| --- | --- |
| [controls](controls.js) | Running jumps, landing, flight speeds, time and saved camera state |
| [continuity](continuity.js) · [preview](preview.js) | Replaying a hunt, restoring the original timeline, completing and cancelling the tour |
| [depth](depth.js) · [waters](waters.js) | Low-tide clearance on sampled routes and connectivity to the sea |
| [occupancy](occupancy.js) · [flights](flights.js) | Ground connections, distance travelled, sampled wing clearance and flock movement |
| [encounters](encounters.js) · [ecosystem](ecosystem.js) | Responses during pursuits, population balance and variation across starts |
| [listener](listener.js) · [soundfield](soundfield.js) | Whether sound notifications change simulation history, and how the listener's surroundings vary |

Samples from successive ticks can describe the same chase. A sampled wing margin excludes separate rock meshes. A finite population run can reveal a collapse but cannot establish indefinite stability.

## Browser and audio

Install Python Playwright and Chromium. The optional `CHROME` environment variable selects another Chromium executable.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py index.html
LIVE=1 python3 tests/browser.py saved.html
```

The first pass holds the animation loop after its first draw so it can isolate the UI, keyboard, pointer capture and HTML download. It writes `saved.html`. The second pass opens that export with the normal animation loop and checks movement. Set `SHOTS=1` on the first pass for extra captures. The browser probe uses software WebGL, so it cannot measure hardware performance.

To render the audio checks, run `python3 tests/mix.py` after the native soundfield probe. Set `WAV=1` to retain the audio. This bench holds the listener and source locations fixed between event onsets. Its level checks do not establish perceived balance during free flight.

## Photography and cartography

[photographs.js](photographs.js), [landscapes.js](landscapes.js) and [sunfall.js](sunfall.js) write PNG frames using ImageMagick's `convert` command. The [atlas script](atlas.py) uses NumPy and Matplotlib to plot the [sampled elevation field](relief.js). It rewrites the atlas image in the repository.

```sh
PROBE=tests/photographs.js node tests/research.cjs p 1920 1080
PROBE=tests/landscapes.js node tests/research.cjs p 1440 810
PROBE=tests/sunfall.js node tests/research.cjs p 1600 900
PROBE=tests/relief.js node tests/research.cjs p 256 144
python3 tests/atlas.py
```

[Gallery and camera notes](../assets/README.md)

For the full archipelago view, run `python3 tests/survey.py` after compiling the bridge. It uses a temporary copy of the HTML with less atmospheric haze and a camera above the normal flight ceiling. The playable file stays unchanged.
## The natural history photographs

The [field observations](../observations/README.md) have a second replay that makes no images. With the native bridge compiled as above, these commands compare its measurements to the publication and check the reading paths.

```sh
mkdir -p results tests/frames
LP_NUM_THREADS=2 PROBE=tests/observation-check.js node tests/research.cjs p 256 144
cmp results/observations.csv observations/measurements.csv
python3 tests/check_links.py
```

The [camera notebook](natural-history.js) holds each shot's starting site, tick, lens and position. Each image is a single frame.

```sh
export LP_NUM_THREADS=2
for roll in sky reef land; do
    ROLL=$roll PROBE=tests/natural-history.js node tests/research.cjs p 1800 1012
done
for roll in field margin portraits places water small air leaves; do
    ROLL=$roll PROBE=tests/natural-history.js node tests/research.cjs p 1152 648
done
convert tests/frames/stalking.png -strip -sampling-factor 4:4:4 -quality 91 results/stalking.jpg
```

The full photos use the JPEG settings in the last line. The [picture index](../encyclopedia/README.md) uses 480-pixel copies at quality 85. The stalk and pursuit use the ordinary Amber Run state. One harp was manually triggered at the start of the Gloaming roll. No actor was added, moved or recoloured for these frames. The camera and lighting vary between rolls.

[profiles.cjs](profiles.cjs) and [profiles.js](profiles.js) build the [scale plate](../encyclopedia/scale.md). Running `node tests/profiles.cjs` also needs the Open Sans fonts. It writes a temporary diagnostic renderer under `tests/frames` and replaces `assets/scale.png`. The play file is never rewritten.
## Offline fieldbook

The optional [fieldbook generator](fieldbook.py) gathers the Markdown, images, linked sources, observations and playable file into a single reading copy under `results/`. It needs Python 3, `markdown-it-py` and Graphviz's `dot`. It expects the trusted contents of this repository and renders the Markdown with inline HTML enabled.

```sh
python3 tests/fieldbook.py
```

The search index covers the reading pages. The play link opens the bundled build in a new tab. For long-term field book storage, the stable location of the standalone game is preferable to the temporary address used by the reading copy.
