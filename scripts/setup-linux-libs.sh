#!/usr/bin/env bash
# Minimal Linux boxes without root: fetch libnss3/libnspr4 so Remotion's Chrome can start.
#   source scripts/setup-linux-libs.sh   (exports LD_LIBRARY_PATH for this shell)
set -e
D="${NSS_DIR:-/tmp/libs}"; mkdir -p "$D"; cd "$D"
curl -sO http://deb.debian.org/debian/pool/main/n/nspr/libnspr4_4.35-1_amd64.deb
curl -sO "http://deb.debian.org/debian/pool/main/n/nss/libnss3_3.87.1-1+deb12u2_amd64.deb"
for f in *.deb; do dpkg -x "$f" ex; done
export LD_LIBRARY_PATH="$D/ex/usr/lib/x86_64-linux-gnu:${LD_LIBRARY_PATH:-}"
echo "LD_LIBRARY_PATH=$LD_LIBRARY_PATH"
