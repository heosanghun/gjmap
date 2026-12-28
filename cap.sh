#!/usr/bin/env bash
# 화면 캡처. PW=playwright 패키지 경로, SHOTS=저장 폴더
cd "$(dirname "$0")/web" && npx vite build 2>&1 | grep -iE "error" ; cd ..
mkdir -p "${SHOTS:-shots}"; node shot.mjs "${SHOTS:-shots}" "$@" 2>&1 | head -30
