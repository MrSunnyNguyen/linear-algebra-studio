#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
mapfile -d '' files < <(find src test -name '*.java' ! -name LibraryTest.java -print0)
javac --release 17 -encoding UTF-8 -Xlint:all -d out "${files[@]}"
java -cp out verification.AllChecks
