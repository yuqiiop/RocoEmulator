#!/bin/sh
# POSIX convenience wrapper. On Windows, `node tools/run-tests.mjs` works too.
set -eu
root=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
target=${1:-test.js}
case "$target" in
  /*) ;;
  *) target="$root/tests/$target" ;;
esac
cd "$root"
cat data.js leaders.js gear.js effects.js items.js skills.js mechanics.js engine.js "$target" | node
