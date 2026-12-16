from datetime import date


def calculate_accrued_leave(check_date: date, start_date: date) -> float:
    """Return leave earned this year since starting, rounded down to half a day."""
    if check_date < start_date:
        raise ValueError("The date to check is before the start date.")

    year_start = date(check_date.year, 1, 1)
    year_end = date(check_date.year, 12, 31)
    days_in_year = (year_end - year_start).days + 1
    accrual_start = max(year_start, start_date)
    days_elapsed = (check_date - accrual_start).days + 1

    # Calculate whole half-days using integer division to round down exactly.
    half_days_earned = (25 * 2 * days_elapsed) // days_in_year
    return half_days_earned / 2


def main():
    while True:
        date_text = input("Enter the date to check (YYYY-MM-DD): ")
        try:
            check_date = date.fromisoformat(date_text)
            if check_date.isoformat() != date_text:
                raise ValueError
        except ValueError:
            print("Please enter a valid date in YYYY-MM-DD format.")
        else:
            break

    while True:
        start_text = input("Enter the person's start date (YYYY-MM-DD): ")
        try:
            start_date = date.fromisoformat(start_text)
            if start_date.isoformat() != start_text:
                raise ValueError
        except ValueError:
            print("Please enter a valid date in YYYY-MM-DD format.")
        else:
            break

    try:
        leave = calculate_accrued_leave(check_date, start_date)
    except ValueError as error:
        print(error)
        return

    try:
        carry_over = float(input("Enter unused days carried over from last year: "))
    except ValueError:
        print("Please enter a number of days.")
        return

    leave += min(carry_over, 3)

    try:
        leave_taken = float(input("Enter days of leave taken this year: "))
    except ValueError:
        print("Please enter a number of days.")
        return

    leave -= leave_taken
    print(f"Final leave balance: {leave:.1f} days")


if __name__ == "__main__":
    main()
