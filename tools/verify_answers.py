"""Verify the computational answers in the exercise bank.

Reads the temporary JSON export written by tools/validate.mjs and checks
that each key numeric/boolean answer matches the value the question asks for.
"""
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
EXPORT = os.path.join(HERE, ".exercises.json")

with open(EXPORT, encoding="utf-8") as fh:
    bank = json.load(fh)

by_id = {}
for group in bank.values():
    for ex in group:
        by_id[ex["id"]] = ex

results = []


def answer_text(ex_id):
    ex = by_id[ex_id]
    if ex.get("accept"):
        value = ex["accept"][0]
    else:
        value = ex["options"][ex["answer"]]
    value = re.sub(r"<[^>]+>", "", value)
    return value.replace("\u2212", "-").strip()


def check(ex_id, value, label):
    got = answer_text(ex_id)
    ok = False
    if isinstance(value, bool):
        want = "true" if value else "false"
        ok = got.lower() in {want, "1" if value else "0", "yes" if value else "no"}
    elif isinstance(value, (int, float)):
        try:
            ok = abs(float(got.replace(",", ".")) - float(value)) <= 0.005
        except ValueError:
            ok = False
    else:
        ok = str(value).lower() in got.lower()
    results.append((ok, ex_id, label, got))
    return ok


def check_text(ex_id, needles, label):
    got = answer_text(ex_id).lower()
    ok = all(n.lower() in got for n in needles)
    results.append((ok, ex_id, label, answer_text(ex_id)))
    return ok


def check_mcq(ex_id, needles, label):
    return check_text(ex_id, needles, label)


# Foundations
check("f-18", 17 // 5, "17 DIV 5")
check("f-19", 17 % 5, "17 mod 5")
check("f-21", not (True and False), "NOT (TRUE AND FALSE)")
check("f-22", 3 + 4 * 2, "3 + 4 * 2")
check("f-23", (3 + 4) * 2, "(3 + 4) * 2")
check("f-25", abs(-12), "Abs(-12)")
check("f-26", math.sqrt(16), "Sqrt(16)")
check("f-13", 2, "A/B trace final B")
check("f-14", 6, "A/B trace final A")
check("f-16", 10, "x trace")
check("f-17", 5, "y trace")

# Sequential
check("s-02", 7 + 5, "sum 7 + 5")
check("s-05", 6 * 7, "product 6 x 7")
check("s-07", 9 * 9, "square 9")
check("s-10", 10 * 9.81, "weight 10 kg")
check("s-14", 1 / (1 / 2 + 1 / 3 + 1 / 6), "parallel 2,3,6")
check("s-16", 200 * 0.20, "VAT 20% of 200")
check("s-17", 200 + 40, "TTC 200 + 40")
check_text("s-19", ["1 day", "1 hour", "1 minute", "1 second"], "90061 conversion")
check_text("s-20", ["1,1,1"], "3661 conversion")
check("s-22", math.hypot(3, 4), "distance 3-4")
check("s-23", math.hypot(6, 8), "distance 6-8")

# C
check("c-13", 7 // 2, "C int 7/2")
check("c-14", 7.0 / 2, "C 7.0/2")
check("c-15", 7 % 2, "C 7%2")
check("c-19", 5 + 3, "x += 3")

# Selective
check("sel-11", max(3, 7, 5), "max 3,7,5")
check("sel-12", max(-5, -1, -9), "max negatives")
check("sel-15", -6 % 2, "Python -6 % 2")
check("sel-16", math.fmod(-3, 2), "C -3 % 2")
check("sel-25", abs(-3.5), "fabs -3.5")
check_text("sel-27", ["2", "3"], "roots x^2-5x+6")

# Flowcharts
check("fl-07", 1200 * 0.05, "discount 1200")
check("fl-08", 0, "discount 800")

# Loops
check("lo-09", sum(range(1, 6)), "sum 1..5")
check("lo-10", sum(range(1, 11)), "sum 1..10")
check("lo-16", 10 * 10, "table lines")
check("lo-19", 5 * 6 // 2, "upper triangle n=5")
check("lo-21", math.factorial(5), "5!")
check("lo-22", math.factorial(0), "0!")
check_mcq("lo-24", ["exceeds", "32-bit"], "13! overflow")
check("lo-33", 17 + 10, "next ten last")
check("lo-38", sum(range(1, 5)), "left triangle stars")
check_mcq("lo-37", ["i == j"], "diagonal condition")

# 1D arrays
check("ar-10", 3 * 4 + 8, "3i+8 at i=4")
check("ar-11", 4**2 - 1, "i^2-1 at i=4")
check("ar-13", sum([4, 8, 15, 16, 23]), "sum array")
check("ar-14", sum([4, 8, 15, 16, 23]) / 5, "average array")
check("ar-17", max([7, 3, 9, 1, 5]), "max array")
check("ar-18", min([7, 3, 9, 1, 5]), "min array")
check("ar-21", [4, 8, 15, 16, 23].index(16), "search 16")
check("ar-22", -1, "search 99")
check_text("ar-25", ["50", "40", "30", "20", "10"], "reverse array")

# 2D arrays
check("tw-01", 3 * 4, "3x4 cells")
check("tw-02", 2 * 5, "2x5 cells")
check("tw-10", 1 + 4, "diagonal 2x2")
check("tw-13", 55 in [83, 66, 12, 34, 55, 76, 100, 7, 99], "search 55")
check_text("tw-17", ["6", "8", "10", "12"], "matrix sum")

# Revision
check("rev-02", sum(i for i in range(1, 6) if 6 % i == 0) == 6, "6 perfect")
check("rev-05", [2, 4, 6, 4].count(4), "frequency of 4")
check_text("rev-11", ["11", "13", "17", "19"], "primes 10..20")
u = 0
for _ in range(3):
    u = 2 * u + 6
check("rev-14", u, "U4 recurrence")

# Bonus
check("bo-07", 7 // 2, "Python 7//2")
check("bo-08", 7 / 2, "Python 7/2")

failed = [r for r in results if not r[0]]
for ok, ex_id, label, got in results:
    print(("PASS " if ok else "FAIL ") + ex_id + " " + label + " -> " + got)

print(f"\n{len(results) - len(failed)}/{len(results)} computational checks passed")
sys.exit(1 if failed else 0)
