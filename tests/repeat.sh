#!/bin/sh
# Optional. Compile the native WebGL harness on a machine with Node and Mesa.
set -eu
cd "$(dirname "$0")/.."
mkdir -p results trials long tests/frames
cc -O2 -fPIC -shared tests/gl.c -o tests/gl.node -Wl,-l:libEGL.so.1 -Wl,-l:libGLESv2.so.2
export LP_NUM_THREADS=2
unset NO_BITE NACRE_HTML
for test in controls reef depth waters occupancy continuity encounters flights listener soundfield preview; do
 PROBE=tests/$test.js node tests/research.cjs p 320 180 > results/$test.log
done
if [ "${SHOTS:-}" = "1" ];then PROBE=tests/landscapes.js node tests/research.cjs p 820 468 >results/landscapes.log; fi
if [ "${1:-}" = "all" ];then
 export PROBE=tests/ecosystem.js SEED=0 INTERVAL=228
 for scenario in day night twilight shade sunset;do
  SCENARIO="$scenario" DURATION=684 BATCH=6 node tests/research.cjs p 288 162 > trials/$scenario.log
  if [ "$scenario" != "twilight" ];then
   SCENARIO="$scenario" DURATION=3420 BATCH=1 node tests/research.cjs p 288 162 > long/$scenario.log
  fi
 done
fi
if [ "${1:-}" = "all" ];then python3 tests/summary.py; fi
