#!/usr/bin/env bash
# Apply, verify, or reverse the zpi changes kept separately from upstream.

set -euo pipefail

cd "$(dirname "$0")/.."
shopt -s nullglob
patches=(patches/*.patch)
shopt -u nullglob

if [[ ${#patches[@]} -eq 0 ]]; then
    echo "No patches found in patches/" >&2
    exit 1
fi

command="${1:-apply}"
case "$command" in
    apply)
        if git apply --check "${patches[@]}" 2>/dev/null; then
            git apply "${patches[@]}"
            echo "Applied ${#patches[@]} zpi patch(es)."
        elif git apply --reverse --check "${patches[@]}" 2>/dev/null; then
            echo "All zpi patches are already applied."
        else
            git apply --check "${patches[@]}"
        fi
        ;;
    check)
        if git apply --check "${patches[@]}" 2>/dev/null; then
            echo "All zpi patches apply cleanly."
        elif git apply --reverse --check "${patches[@]}" 2>/dev/null; then
            echo "All zpi patches are already applied and reverse cleanly."
        else
            git apply --check "${patches[@]}"
        fi
        ;;
    reverse)
        git apply --reverse --check "${patches[@]}"
        git apply --reverse "${patches[@]}"
        echo "Reversed ${#patches[@]} zpi patch(es)."
        ;;
    *)
        echo "Usage: $0 [apply|check|reverse]" >&2
        exit 2
        ;;
esac
