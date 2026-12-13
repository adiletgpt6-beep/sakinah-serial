#!/bin/bash
# tools/sheet.sh ep01 t1 t2 ... -> build/<ep>/preview/sheet.jpg (6 в ряд)
EP=$1; shift; D=build/$EP/preview; n=$#
node tools/preview.mjs $EP "$@" || exit 1
L=$(python3 -c "
n=$n
print('|'.join(('+'.join(['w0']*(i%6)) or '0')+'_'+('+'.join(['h0']*(i//6)) or '0') for i in range(n)))")
ffmpeg -v error -y $(for t in "$@"; do echo -i $D/t_$t.jpg; done) -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i]"; done)xstack=inputs=$n:layout=$L:fill=black,scale=1620:-1" $D/sheet.jpg
