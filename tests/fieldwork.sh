#!/bin/sh
# Reproduce the population, signal and flight studies, leaving published data intact.
set -eu
cd "$(dirname "$0")/.."
mkdir -p results
cc -O2 -fPIC -shared tests/gl.c -o tests/gl.node -Wl,-l:libEGL.so.1 -Wl,-l:libGLESv2.so.2
export LP_NUM_THREADS=2
unset NACRE_HTML
for probe in reef sailers; do
    PROBE=tests/$probe.js node tests/research.cjs p 256 144 > "results/$probe.log"
done
for condition in day shade; do
    for seed in 0 1 2 3 4 5; do
        echo "$condition, start $seed"
        CONDITION=$condition SEED=$seed PROBE=tests/districts.js node tests/research.cjs p 256 144 > "results/$condition-$seed.log"
    done
done
python3 tests/check_data.py results
