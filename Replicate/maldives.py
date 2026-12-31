from pathlib import Path
import json
import math

CHAIN = [(-0.69, 73.16), (-0.30, 73.43), (0.50, 73.30), (1.90, 73.40), (2.25, 73.21), (2.67, 72.89), (3.20, 73.00), (4.17, 73.51), (5.10, 73.07), (6.00, 73.20), (7.10, 72.90)]
LINE = [(a[0] + (b[0] - a[0]) * k / 20, a[1] + (b[1] - a[1]) * k / 20) for a, b in zip(CHAIN, CHAIN[1:]) for k in range(21)]


def miles(p, q):
    a, b = math.radians(p[0]), math.radians(q[0])
    h = math.sin((b - a) / 2) ** 2 + math.cos(a) * math.cos(b) * math.sin(math.radians(q[1] - p[1]) / 2) ** 2
    return 2 * 3958.7613 * math.asin(math.sqrt(h))


def nearest(p):
    return min(miles(p, q) for q in LINE)


rows = []
for file in sorted((Path(__file__).resolve().parent / 'paths').glob('official-*.json')):
    for track in json.loads(file.read_text())['tracks']:
        if track['status'] == 'complete':
            rows.append((nearest(track['end']), min(map(nearest, track['points'])), nearest(track['points'][0])))
ends = sorted(r[0] for r in rows)
print(len(rows), 'passing paths')
for limit in (100, 200, 500):
    print(sum(e <= limit for e in ends), 'end and', sum(r[1] <= limit for r in rows), 'pass within', limit, 'miles of the Maldives island chain')
print(sum(r[0] < r[2] for r in rows), 'end closer to the Maldives than they started')
middle = len(ends) // 2
print('median end distance', round((ends[middle - 1] + ends[middle]) / 2 if len(ends) % 2 == 0 else ends[middle]), 'miles')
