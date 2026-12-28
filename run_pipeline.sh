#!/usr/bin/env bash
# 국토부 원자료(data/raw) -> web/public/data
set -e; cd "$(dirname "$0")"; PY=.venv/Scripts/python; export PYTHONIOENCODING=utf-8 PYTHONUTF8=1
$PY pipeline/s1_base.py
$PY pipeline/s2_buildings.py & a=$!; $PY pipeline/s3_surface.py & b=$!; wait $a; wait $b
$PY pipeline/s4_network.py & a=$!; $PY pipeline/s6_roads.py & b=$!; $PY pipeline/s7_cover.py & c=$!; wait $a; wait $b; wait $c
$PY pipeline/s5_meta.py
