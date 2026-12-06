#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
rm -rf build/classes
mkdir -p build/classes/web
mapfile -d '' files < <(find la-core/src/main/java la-core/src/test/java la-api/src/main/java/com/las/api/dto la-api/src/main/java/com/las/api/services preview/src -name '*.java' ! -name '*Test.java' -print0)
javac --release 17 -encoding UTF-8 -Xlint:all -d build/classes "${files[@]}"
java -cp build/classes verification.AllChecks
java -cp build/classes verification.ReductionChecks
cp preview/assets/* build/classes/web/
cp preview/THIRD_PARTY_NOTICES.txt build/classes/
jar --create --file linear-algebra-studio-preview.jar --main-class com.las.preview.PreviewServer -C build/classes .
