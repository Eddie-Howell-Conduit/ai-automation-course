"""Run the cases in test_cases.md without changing the table or calculator."""

from contextlib import redirect_stdout
from decimal import Decimal, InvalidOperation
from io import StringIO
from pathlib import Path
import re
from unittest.mock import patch

import leave_calculator


def read_cases():
    """Read the Markdown table afresh, using column names rather than positions."""
    table_path = Path(__file__).with_name("test_cases.md")
    lines = [
        line.strip()
        for line in table_path.read_text(encoding="utf-8").splitlines()
        if line.strip().startswith("|")
    ]
    if len(lines) < 3:
        raise ValueError("test_cases.md must contain a header and test rows.")

    def cells(line):
        return [cell.strip() for cell in line.strip("|").split("|")]

    headers = cells(lines[0])
    required = {"#", "Start date", "Date to check", "Carried over", "Taken", "Expected"}
    if not required.issubset(headers):
        raise ValueError("The test table is missing required columns.")

    cases = []
    for line in lines[1:]:
        values = cells(line)
        if all(re.fullmatch(r":?-+:?", value) for value in values):
            continue
        if len(values) != len(headers):
            raise ValueError(f"Wrong number of columns in table row: {line}")
        cases.append(dict(zip(headers, values)))
    if not cases:
        raise ValueError("The test table contains no cases.")
    return cases


def matches_expected(actual, expected):
    """Compare balances numerically and the table's prose expectation as text."""
    try:
        expected_balance = Decimal(expected)
    except InvalidOperation:
        # The table describes the error message instead of quoting it verbatim.
        # Treat "date to check" and "date" as equivalent wording here.
        def normalize(message):
            message = message.casefold().strip().rstrip(".!?")
            message = re.sub(r"^a message saying\s+", "", message)
            message = message.replace("date to check", "date")
            return " ".join(message.split())

        return normalize(actual) == normalize(expected)

    match = re.fullmatch(r"Final leave balance: (-?\d+(?:\.\d+)?) days", actual)
    return match is not None and Decimal(match.group(1)) == expected_balance


def main():
    failures = 0
    for case in read_cases():
        output = StringIO()
        inputs = [
            case["Date to check"],
            case["Start date"],
            case["Carried over"],
            case["Taken"],
        ]
        try:
            # Exercise the calculator's actual carry-over and taken logic too.
            with patch("builtins.input", side_effect=inputs), redirect_stdout(output):
                leave_calculator.main()
            actual = output.getvalue().strip()
            passed = matches_expected(actual, case["Expected"])
        except Exception as error:
            actual = f"{type(error).__name__}: {error}"
            passed = False

        failures += not passed
        status = "PASS" if passed else "FAIL"
        display_actual = actual.replace("\n", " | ") or "(no output)"
        print(f"{status} #{case['#']}: actual={display_actual}; expected={case['Expected']}")

    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
