"""Check the running booth app against the cases in test_cases.md."""

import json
import re
import sys
from http.client import HTTPException
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen


TABLE = Path(__file__).with_name("test_cases.md")
URL = "http://localhost:3000/api/check"


def cells(line):
    # Remove only the outer pipes: adjacent separators represent empty cells.
    row = line.strip().removeprefix("|").removesuffix("|")
    return [cell.strip() for cell in row.split("|")]


def read_cases():
    lines = TABLE.read_text(encoding="utf-8-sig").splitlines()
    required = {"ID", "Booth", "Start", "Minutes", "Expected"}
    for index, line in enumerate(lines):
        headings = cells(line)
        if required.issubset(headings):
            break
    else:
        raise ValueError("missing table header: ID, Booth, Start, Minutes, Expected")

    separator = cells(lines[index + 1]) if index + 1 < len(lines) else []
    if len(separator) != len(headings) or not all(
        re.fullmatch(r":?-+:?", cell) for cell in separator
    ):
        raise ValueError(f"invalid table separator on line {index + 2}")

    cases = []
    for number, line in enumerate(lines[index + 2:], start=index + 3):
        if not line.strip():
            continue
        values = cells(line)
        if len(values) != len(headings):
            raise ValueError(f"wrong number of cells on line {number}")
        case = dict(zip(headings, values))
        if not case["ID"] or not case["Expected"]:
            raise ValueError(f"missing ID or Expected on line {number}")
        try:
            minutes = int(case["Minutes"])
        except ValueError as exc:
            raise ValueError(f"Minutes must be an integer on line {number}") from exc
        payload = {"booth": case["Booth"], "start": case["Start"], "minutes": minutes}
        cases.append((case["ID"], case["Expected"], payload))

    if not cases:
        raise ValueError("no test cases found")
    return cases


def get_status(payload):
    request = Request(
        URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urlopen(request, timeout=10) as response:
        result = json.load(response)
    if not isinstance(result, dict) or not isinstance(result.get("status"), str):
        raise ValueError("missing or invalid JSON status field")
    return result["status"]


def main():
    try:
        cases = read_cases()
    except (OSError, ValueError) as exc:
        print(f"Cannot read {TABLE.name}: {exc}. No tests run.", file=sys.stderr)
        return 2

    passed = 0
    for case_id, expected, payload in cases:
        success = False
        try:
            actual = get_status(payload)
            success = actual == expected
        except HTTPError as exc:
            actual = f"HTTP error {exc.code}: {exc.reason}"
        except (OSError, HTTPException) as exc:
            actual = f"Connection error at {URL}: {exc}. Is the app running?"
        except ValueError as exc:
            actual = f"Unreadable response: {exc}"

        verdict = "PASS" if success else "FAIL"
        print(f"{case_id} | Expected: {expected} | Actual: {actual} | {verdict}")
        passed += int(success)

    failed = len(cases) - passed
    print(f"Total: {len(cases)} | PASS: {passed} | FAIL: {failed}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
