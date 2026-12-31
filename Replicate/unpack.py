from array import array
from pathlib import Path
import hashlib
import json
import lzma
import struct
import sys

if len(sys.argv) != 2:
    sys.exit('Usage: python3 unpack.py "/Applications/Ocean Backtrack.app"')
source = Path(sys.argv[1]) / 'Contents/Resources/web/data'
target = Path(__file__).resolve().parent / 'data'
for name in ('oscar-native', 'ncep-10m-wind', 'hycom-surface'):
    spec = json.loads((target / f'{name}-manifest.json').read_text())
    raw = lzma.open(source / (spec['binaryFile'] + '.xz')).read()
    entries, count = struct.unpack('<II', raw[:8])
    start = 8 + entries * 4
    width = 2 if entries else 4
    joined = bytearray(count * width)
    for plane in range(width):
        joined[plane::width] = raw[start + plane * count:start + (plane + 1) * count]
    if entries:
        table = array('I', raw[8:start])
        joined = array('I', (table[i] for i in array('H', bytes(joined)))).tobytes()
    if hashlib.sha256(joined).hexdigest() != spec['sha256']:
        sys.exit(f'{name} differs from the record used in the study.')
    (target / spec['binaryFile']).write_bytes(joined)
    print(name, 'matches the record used in the study')
