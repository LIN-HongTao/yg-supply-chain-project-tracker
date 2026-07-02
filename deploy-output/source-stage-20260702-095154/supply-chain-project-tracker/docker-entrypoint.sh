#!/bin/sh
set -eu

DATA_DIR="${DATA_DIR:-/app/data}"
DEFAULT_DATA_DIR="${DEFAULT_DATA_DIR:-/app/default-data}"

mkdir -p "$DATA_DIR" /app/runtime-data

if [ -d "$DEFAULT_DATA_DIR" ]; then
  for src in "$DEFAULT_DATA_DIR"/*; do
    [ -f "$src" ] || continue
    dest="$DATA_DIR/$(basename "$src")"
    if [ "${OVERWRITE_DEFAULT_DATA:-0}" = "1" ] || [ ! -f "$dest" ]; then
      cp "$src" "$dest"
    fi
  done
fi

exec "$@"
