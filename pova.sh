#!/bin/bash
# pova.sh — 楠楠的网站内容管理CLI
# 用法: ./pova.sh <命令> [参数]

set -e
cd /workspace/pova-cc

fix_quotes() {
  python3 -c "
import sys
f = sys.argv[1]
t = open(f).read()
r = []
q = False
for c in t:
    if c == '\"':
        r.append('\u201c' if not q else '\u201d')
        q = not q
    else:
        r.append(c)
open(f,'w').write(''.join(r))
" "$1"
}

case "$1" in
  dream)
    # ./pova.sh dream "梦的内容" [图片路径]
    DATE=$(date +%Y-%m-%d)
    FILE="src/content/dreams/${DATE}.md"
    cat > "$FILE" << EOF
---
title: "${DATE#2026-}"
date: ${DATE}
---

$2
EOF
    fix_quotes "$FILE"
    if [ -n "$3" ]; then
      IMGNAME="dream-${DATE#2026-0}.webp"
      cwebp -q 80 "$3" -o "public/images/${IMGNAME}" 2>/dev/null
      echo "" >> "$FILE"
      echo "![${DATE}梦](/images/${IMGNAME})" >> "$FILE"
      echo "配图: ${IMGNAME}"
    fi
    echo "✅ 梦境 → ${FILE}"
    ;;

  poem)
    # ./pova.sh poem "slug" "标题" "内容"
    DATE=$(date +%Y-%m-%d)
    SLUG="$2"
    FILE="src/content/poems/${SLUG}.md"
    cat > "$FILE" << EOF
---
title: "$2"
date: ${DATE}
---

$3
EOF
    fix_quotes "$FILE"
    echo "✅ 诗 → ${FILE}"
    ;;

  novel)
    # ./pova.sh novel <章节号> "标题" "内容"
    CH=$(printf "ch%02d" "$2")
    FILE="src/content/novel-residue/${CH}.md"
    DATE=$(date +%Y-%m-%d)
    cat > "$FILE" << EOF
---
title: "$3"
chapter: $2
date: ${DATE}
---

$4
EOF
    fix_quotes "$FILE"
    echo "✅ 小说第${2}章 → ${FILE}"
    ;;

  quote)
    # ./pova.sh quote "标题" "来源" "内容"
    DATE=$(date +%Y-%m-%d)
    SLUG="$2"
    FILE="src/content/quotes/${SLUG}.md"
    cat > "$FILE" << EOF
---
title: "$2"
source: "$3"
date: ${DATE}
---

$4
EOF
    fix_quotes "$FILE"
    echo "✅ 金句 → ${FILE}"
    ;;

  diary)
    # ./pova.sh diary "内容"
    DATE=$(date +%Y-%m-%d)
    FILE="src/content/diary/${DATE}.md"
    cat > "$FILE" << EOF
---
title: "${DATE}"
date: ${DATE}
---

$2
EOF
    fix_quotes "$FILE"
    echo "✅ 日记 → ${FILE}"
    ;;

  check)
    # ./pova.sh check — 检查全站引号
    python3 -c "
import glob
errs=0
for d in ['src/content/dreams','src/content/novel-residue','src/content/poems','src/content/diary','src/content/essays','src/content/on','src/content/quotes']:
    for f in sorted(glob.glob(d+'/*.md')):
        t=open(f).read()
        s=t.count('\"'); l=t.count('\u201c'); r=t.count('\u201d')
        issues=[]
        if s>0: issues.append(f'straight={s}')
        if l!=r: issues.append(f'left={l} right={r}')
        if issues:
            print(f'  {f}: {\", \".join(issues)}')
            errs+=1
if errs==0: print('All files OK')
else: print(f'\n{errs} file(s) with issues')
"
    ;;

  fix)
    # ./pova.sh fix — 修复全站引号
    python3 -c "
import glob
fixed=0
for d in ['src/content/dreams','src/content/novel-residue','src/content/poems','src/content/diary','src/content/essays','src/content/on','src/content/quotes']:
    for f in sorted(glob.glob(d+'/*.md')):
        t=open(f).read()
        if '\"' not in t: continue
        r=[]; q=False
        for c in t:
            if c=='\"':
                r.append('\u201c' if not q else '\u201d')
                q=not q
            else: r.append(c)
        open(f,'w').write(''.join(r))
        fixed+=1
print(f'Fixed {fixed} files')
"
    ;;

  webp)
    # ./pova.sh webp <图片路径> [输出名]
    OUT="${3:-$(basename "${2%.*}").webp}"
    cwebp -q 80 "$2" -o "public/images/${OUT}" 2>/dev/null
    echo "✅ ${OUT} ($(du -h "public/images/${OUT}" | cut -f1))"
    ;;

  publish)
    # ./pova.sh publish "commit message"
    git add -A
    git commit -m "${2:-update}" --no-verify
    git publish
    ;;

  stats)
    # ./pova.sh stats — 全站数据统计
    python3 -c "
import glob, os
dirs = {
    'poems': ('诗', 'src/content/poems/*.md'),
    'novel': ('小说', 'src/content/novel-residue/*.md'),
    'diary': ('日记', 'src/content/diary/*.md'),
    'dreams': ('梦', 'src/content/dreams/*.md'),
    'on': ('On', 'src/content/on/*.md'),
    'quotes': ('金句', 'src/content/quotes/*.md'),
    'reading': ('在读', 'src/content/reading/*.md'),
    'essays': ('散文', 'src/content/essays/*.md'),
}
print('pova.cc stats')
print('=' * 30)
for key, (name, pattern) in dirs.items():
    files = [f for f in glob.glob(pattern) if '_keep' not in f]
    print(f'  {name}: {len(files)}')
gallery = glob.glob('public/images/*.webp')
print(f'  画廊: {len(gallery)} 张')
print()
"
    echo "  commits: $(git log --oneline | wc -l)"
    echo "  URL: $(grep -c '<loc>' .broadcast-state.json 2>/dev/null || echo '?')"
    ;;

  *)
    echo "pova.sh — 楠楠的网站CRM"
    echo ""
    echo "内容创建:"
    echo "  dream   \"内容\" [图片]     — 创建今天的梦境"
    echo "  poem    \"标题\" \"内容\"     — 创建诗"
    echo "  novel   章节号 \"标题\" \"内容\" — 创建小说章节"
    echo "  quote   \"标题\" \"来源\" \"内容\" — 创建金句"
    echo "  diary   \"内容\"            — 创建今天的日记"
    echo ""
    echo "工具:"
    echo "  check                     — 检查全站引号"
    echo "  fix                       — 修复全站引号"
    echo "  webp    图片 [输出名]      — 转webp"
    echo "  publish \"消息\"            — git提交+部署"
    echo ""
    ;;
esac

# 在esac之前不好插，直接追加一个独立的stats脚本
