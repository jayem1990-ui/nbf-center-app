#!/bin/bash
# 전체 검사를 8개씩 동시에 돌려요(약 1분). 마지막 줄이 "통과 N/N"이고 위에 실패 줄이 없어야 배포해요.
cd "$(dirname "$0")" || exit 1
export LANG=C.UTF-8 LC_ALL=C.UTF-8
mkdir -p /tmp/nbf-shots
R=$(ls c[0-9]*.js audit*.js | sed 's/\.js$//' | xargs -P 8 -I{} sh -c 'echo "{} $(timeout 60 node {}.js 2>&1 | grep -a "FAIL\|CRASH\|Error\|waiting for\|errors\|이상없음\|넘침 [0-9]" | tail -n 6 | cut -c1-260 | tr "\n" " ")"')
N=$(ls c[0-9]*.js | wc -l)
OK=$(echo "$R" | grep -a -c "^c[0-9]* .*errors \[\] fails 0")
echo "$R" | grep -a -v "^c[0-9]* .*errors \[\] fails 0"
echo "통과 $OK/$N (audit 3줄은 errors [], 이상없음, 넘침 0 이어야 함)"
[ "$OK" = "$N" ]
