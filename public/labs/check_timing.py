"""Compare a synthetic CAN log with the fictional message list. Standard library only.

Usage: python check_timing.py can-log-anomalies.csv
"""
import csv
import sys
from collections import defaultdict

EXPECTED = {"110": 0.02, "1B0": 0.05, "2A0": 0.1, "310": 0.2, "3C0": 0.5, "4F0": 1.0}
LOG_SECONDS = 10

frames = defaultdict(list)
with open(sys.argv[1], newline="") as log:
    for row in csv.DictReader(log):
        counter = int(row["data_hex"].split()[0], 16)
        frames[row["id_hex"]].append((float(row["time_s"]), counter))

for can_id, seen in sorted(frames.items()):
    period = EXPECTED.get(can_id)
    if period is None:
        print(f"0x{can_id}: not in the message list, {len(seen)} frames, first at {seen[0][0]:.1f} s")
        continue
    pairs = list(zip(seen, seen[1:]))
    early = [b[0] for a, b in pairs if b[0] - a[0] < period * 0.5]
    jumps = sum(1 for a, b in pairs if b[1] != (a[1] + 1) % 16)
    silent = LOG_SECONDS - seen[-1][0]
    notes = []
    if early:
        notes.append(f"{len(early)} early frames between {early[0]:.1f} s and {early[-1]:.1f} s")
    if jumps:
        notes.append(f"{jumps} counter jumps")
    if silent > period * 3:
        notes.append(f"silent after {seen[-1][0]:.1f} s")
    print(f"0x{can_id}: {'; '.join(notes) or 'as expected'}")
