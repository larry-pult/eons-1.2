"""Validate local links, line numbers, headings and reachability in a release tree."""
from pathlib import Path
import re
import sys
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
pages = {p.resolve() for p in ROOT.rglob('*.md')
         if not set(p.relative_to(ROOT).parts) & {'.git', 'results', 'trials', 'long', 'frames'}}
assets = {f.resolve() for f in (ROOT / 'assets').rglob('*') if f.is_file()}
outgoing = {}
errors = []
count = 0


def anchors(document):
    for title in re.findall(r'^#{1,6} (.+)$', document, re.M):
        yield re.sub(r'[^\w -]', '', title.lower()).replace(' ', '-')


for page in sorted(pages):
    outgoing[page] = set()
    for ref in re.findall(r'\]\(([^)\s]+)\)', page.read_text()):
        if ref.startswith(('https://', 'http://')):
            continue
        count += 1
        path, _, fragment = unquote(ref).partition('#')
        target = (page.parent / path).resolve() if path else page
        if ROOT not in target.parents or not target.is_file():
            errors.append(f'{page.relative_to(ROOT)} missing {ref}')
            continue
        outgoing[page].add(target)
        if fragment:
            match = re.fullmatch(r'L(\d+)', fragment)
            content = target.read_text()
            if match:
                valid = 1 <= int(match.group(1)) <= len(content.splitlines())
            else:
                valid = fragment in set(anchors(content))
            if not valid:
                errors.append(f'{page.relative_to(ROOT)} invalid fragment {ref}')

seen = set()
pending = [ROOT / 'README.md']
while pending:
    node = pending.pop()
    if node not in seen:
        seen.add(node)
        pending.extend(outgoing.get(node, []))
errors += [f'Unreachable {f.relative_to(ROOT)}' for f in sorted((pages | assets) - seen)]
print(f'{count} local references, {len(pages)} Markdown pages, {len(assets) - 1} visual assets')
if errors:
    sys.exit('\n'.join(errors))
print('Local links and reachability verified')
