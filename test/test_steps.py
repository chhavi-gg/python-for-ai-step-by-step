"""Runs every step and compares what it prints: python test/test_steps.py"""
import json
import subprocess
import sys
from pathlib import Path

here = Path(__file__).parent
expected = json.loads((here / "expected.json").read_text(encoding="utf-8"))
steps = sorted((here.parent / "steps").glob("*.py"))
assert [s.name for s in steps] == sorted(expected), "a step is missing"
for step in steps:
    run = subprocess.run([sys.executable, "-X", "utf8", step], capture_output=True, text=True, encoding="utf-8")
    assert run.returncode == 0, run.stderr
    assert run.stdout == expected[step.name], f"{step.name} prints something else"
    print("ok  ", step.name)
