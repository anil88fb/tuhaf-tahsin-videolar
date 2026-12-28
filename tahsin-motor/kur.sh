#!/bin/bash
# Bu klasorde bir kez calistir: bagimliliklar + deniz motoru
set -e
cd "$(dirname "$0")"
python3 -c "import cairocffi,cv2,numpy,scipy,soundfile" 2>/dev/null || pip install --break-system-packages -q cairocffi opencv-python-headless numpy scipy soundfile
gcc -O3 -march=native -ffast-math -shared -fPIC sea.c -o sea.so -lm
fc-list | grep -qi "Poppins:style=Bold" || echo "UYARI: Poppins yazi tipi yok"
fc-list | grep -qi "Anton" || echo "UYARI: Anton yazi tipi yok"
echo hazir
